import { NextResponse } from "next/server";
import { db } from "@/db";
import { leads } from "@/db/schema";
import { getClientIp, hashIp } from "@/lib/client-ip";
import { siteConfig } from "@/lib/site-config";
import {
  checkApiRateLimit,
  checkServerRateLimit,
  clearServerSubmission,
  recordServerSubmission,
  verifyCaptcha,
} from "@/lib/rate-limiter";

export const runtime = "nodejs";

const MAX_PAYLOAD_BYTES = 32_768;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Ceiling for the whole site, in case someone gets around the per-visitor limits
const MAX_ENQUIRIES_PER_WINDOW = 20;
const ENQUIRY_WINDOW_MS = 10 * 60_000;
const PHONE_REGEX = /^[+\d\s()-]{7,30}$/;

type LeadBody = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  service?: unknown;
  propertyType?: unknown;
  area?: unknown;
  preferredDate?: unknown;
  message?: unknown;
  source?: unknown;
  page?: unknown;
  captchaToken?: unknown;
};

const VALID_SOURCES = [
  "contact",
  "quote",
  "callback",
  "service",
  "area",
  "exit-intent",
  "other",
] as const;

const cleanText = (val: unknown, maxLen: number, allowNewlines = false): string => {
  if (val === null || val === undefined) return "";
  const str = typeof val === "string" ? val : String(val);
  const pattern = allowNewlines
    ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F<>]/g
    : /[\u0000-\u001F\u007F<>]/g;
  return str.replace(pattern, "").trim().slice(0, maxLen);
};

/**
 * Short error code for logs. Database error messages can contain the customer's
 * details, so the message itself must never be logged.
 */
const safeErrorCode = (err: unknown): string => {
  const cause = err instanceof Error ? err.cause : undefined;
  for (const item of [cause, err]) {
    const code = (item as { code?: unknown } | null | undefined)?.code;
    if (typeof code === "string" && /^[A-Z0-9_]{1,40}$/.test(code)) return code;
  }
  return "UNKNOWN";
};

export async function handleLeadSubmission(req: Request) {
  const ip = getClientIp(req.headers);
  const ua = cleanText(req.headers.get("user-agent") ?? "", 1000);
  const ipHash = hashIp(ip ?? "unknown");

  // 0. Early API flood rate limit before parsing or DB work
  const apiLimit = checkApiRateLimit(ipHash, 10, 60_000);
  if (!apiLimit.allowed) {
    return NextResponse.json(
      {
        error: "Too many requests. Please try again shortly.",
        retryAfterSeconds: apiLimit.retryAfterSeconds,
      },
      {
        status: 429,
        headers: {
          "Retry-After": apiLimit.retryAfterSeconds.toString(),
        },
      }
    );
  }

  // Enforce max request payload size via Content-Length header
  const contentLengthHeader = req.headers.get("content-length");
  if (contentLengthHeader) {
    const contentLength = Number.parseInt(contentLengthHeader, 10);
    if (Number.isFinite(contentLength) && contentLength > MAX_PAYLOAD_BYTES) {
      return NextResponse.json({ error: "Payload too large" }, { status: 413 });
    }
  }

  let body: LeadBody = {};
  try {
    const ct = req.headers.get("content-type") ?? "";
    if (ct.includes("application/json")) {
      const rawText = await req.text();
      if (Buffer.byteLength(rawText, "utf8") > MAX_PAYLOAD_BYTES) {
        return NextResponse.json({ error: "Payload too large" }, { status: 413 });
      }
      const parsed: unknown = JSON.parse(rawText);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
      }
      body = parsed as LeadBody;
    } else if (
      ct.includes("application/x-www-form-urlencoded") ||
      ct.includes("multipart/form-data")
    ) {
      const rawBuf = await req.arrayBuffer();
      if (rawBuf.byteLength > MAX_PAYLOAD_BYTES) {
        return NextResponse.json({ error: "Payload too large" }, { status: 413 });
      }
      const fd = await new Response(rawBuf, { headers: { "content-type": ct } }).formData();
      body = Object.fromEntries(fd.entries()) as LeadBody;
    } else {
      const rawText = await req.text();
      if (Buffer.byteLength(rawText, "utf8") > MAX_PAYLOAD_BYTES) {
        return NextResponse.json({ error: "Payload too large" }, { status: 413 });
      }
      try {
        const parsed: unknown = JSON.parse(rawText);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
          return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
        }
        body = parsed as LeadBody;
      } catch {
        return NextResponse.json({ error: "Unsupported content type" }, { status: 415 });
      }
    }
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const name = cleanText(body.name, 120);
  const phone = cleanText(body.phone, 40);
  const email = cleanText(body.email, 160);
  const message = cleanText(body.message, 4000, true);
  const service = cleanText(body.service, 80);
  const propertyType = cleanText(body.propertyType, 60);
  const area = cleanText(body.area, 80);
  const preferredDate = cleanText(body.preferredDate, 40);
  const sourceRaw = cleanText(body.source ?? "contact", 40) || "contact";
  const source = (VALID_SOURCES as readonly string[]).includes(sourceRaw) ? sourceRaw : "other";
  const page = cleanText(body.page, 200);
  const captchaToken = cleanText(body.captchaToken, 4096);

  if (!name && !phone && !email) {
    return NextResponse.json(
      { error: "Please provide at least a name, phone number, or email." },
      { status: 400 }
    );
  }

  if (email && !EMAIL_REGEX.test(email)) {
    return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
  }

  if (phone && !PHONE_REGEX.test(phone)) {
    return NextResponse.json({ error: "Please provide a valid phone number." }, { status: 400 });
  }

  // 1. Server-side 3-minute rate limit check
  const rateCheck = checkServerRateLimit(ipHash);
  if (!rateCheck.allowed) {
    const mins = Math.floor(rateCheck.retryAfterSeconds / 60);
    const secs = rateCheck.retryAfterSeconds % 60;
    const timeFormatted = `${mins}:${secs < 10 ? "0" : ""}${secs}`;

    return NextResponse.json(
      {
        error: `Please wait ${timeFormatted} before sending another request.`,
        retryAfterSeconds: rateCheck.retryAfterSeconds,
      },
      {
        status: 429,
        headers: {
          "Retry-After": rateCheck.retryAfterSeconds.toString(),
        },
      }
    );
  }

  // 2. Server-side Captcha & anti-bot verification
  const captchaResult = await verifyCaptcha(captchaToken, ip ?? "");
  if (!captchaResult.success) {
    return NextResponse.json(
      { error: captchaResult.error || "Security verification failed. Please try again." },
      { status: 400 }
    );
  }

  const siteLimit = checkApiRateLimit(
    "all-enquiries",
    MAX_ENQUIRIES_PER_WINDOW,
    ENQUIRY_WINDOW_MS
  );
  if (!siteLimit.allowed) {
    return NextResponse.json(
      { error: "We are receiving a lot of requests right now. Please call or WhatsApp us." },
      { status: 429, headers: { "Retry-After": siteLimit.retryAfterSeconds.toString() } }
    );
  }

  // Start the 3-minute cooldown now, so a double click cannot send the request twice
  recordServerSubmission(ipHash);

  // 3. Generate Reference ID
  const refRandom = Math.floor(100000 + Math.random() * 900000);
  const referenceId = `REF-HC-${refRandom}`;

  let insertedId: number | undefined;
  let delivered = false;

  try {
    const [inserted] = await db
      .insert(leads)
      .values({
        name: name || null,
        email: email || null,
        phone: phone || null,
        service: service || null,
        propertyType: propertyType || null,
        area: area || null,
        preferredDate: preferredDate || null,
        message: message || null,
        source: source as (typeof VALID_SOURCES)[number],
        page: page || null,
        // Without a private salt the hash is useless, so nothing is stored
        ipHash: ip && process.env.IP_HASH_SALT?.trim() ? ipHash : null,
        userAgent: ua || null,
      })
      .returning({ id: leads.id });

    insertedId = inserted?.id;
    delivered = insertedId !== undefined;
  } catch (err) {
    console.warn(
      "Enquiry could not be saved to the database:",
      safeErrorCode(err)
    );
  }

  // 4. Forward to the webhook (HTTPS only, bounded timeout)
  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook && webhook.startsWith("https://")) {
    try {
      const response = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(5000),
        body: JSON.stringify({
          id: insertedId,
          referenceId,
          name,
          email,
          phone,
          service,
          propertyType,
          area,
          preferredDate,
          message,
          source,
          page,
          createdAt: new Date().toISOString(),
          to: siteConfig.email,
        }),
      });
      if (response.ok) {
        delivered = true;
      } else {
        console.error("Lead webhook refused the enquiry with status", response.status);
      }
    } catch (err) {
      console.error(
        "Lead webhook could not be reached:",
        err instanceof Error ? err.name : "unknown error"
      );
    }
  }

  // 5. Never tell a customer we have their request unless it reached us somewhere
  if (!delivered) {
    clearServerSubmission(ipHash);
    console.error("Enquiry was not saved or forwarded. Check DATABASE_URL and LEAD_WEBHOOK_URL.");
    return NextResponse.json(
      {
        error: `We could not send your request. Please call ${siteConfig.phone.primaryDisplay} or WhatsApp ${siteConfig.whatsappDisplay}.`,
      },
      { status: 503 }
    );
  }

  return NextResponse.json({
    ok: true,
    id: insertedId,
    referenceId,
    message: "Request received. We will contact you shortly.",
  });
}

export async function POST(req: Request) {
  return handleLeadSubmission(req);
}

export async function GET() {
  return NextResponse.json(
    { error: "Method Not Allowed" },
    { status: 405, headers: { Allow: "POST" } }
  );
}
