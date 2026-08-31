import { NextResponse } from "next/server";
import { db } from "@/db";
import { leads } from "@/db/schema";
import { siteConfig } from "@/lib/site-config";
import { checkServerRateLimit, recordServerSubmission, verifyCaptcha } from "@/lib/rate-limiter";

export const runtime = "nodejs";

type LeadBody = {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  propertyType?: string;
  area?: string;
  preferredDate?: string;
  message?: string;
  source?: string;
  page?: string;
  captchaToken?: string;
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

const hashString = async (input: string): Promise<string> => {
  const data = new TextEncoder().encode(input);
  if (typeof crypto === "undefined" || !crypto.subtle) {
    let h = 0;
    for (let i = 0; i < data.length; i++) h = (h * 31 + data[i]) >>> 0;
    return h.toString(16);
  }
  const buf = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
    .slice(0, 32);
};

export async function handleLeadSubmission(req: Request) {
  let body: LeadBody = {};
  try {
    const ct = req.headers.get("content-type") ?? "";
    if (ct.includes("application/json")) {
      body = (await req.json()) as LeadBody;
    } else if (ct.includes("application/x-www-form-urlencoded") || ct.includes("multipart/form-data")) {
      const fd = await req.formData();
      body = Object.fromEntries(fd.entries()) as LeadBody;
    } else {
      const text = await req.text();
      try {
        body = JSON.parse(text) as LeadBody;
      } catch {
        return NextResponse.json({ error: "Unsupported content type" }, { status: 415 });
      }
    }
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const name = (body.name ?? "").toString().trim().slice(0, 120);
  const phone = (body.phone ?? "").toString().trim().slice(0, 40);
  const email = (body.email ?? "").toString().trim().slice(0, 160);
  const message = (body.message ?? "").toString().trim().slice(0, 4000);
  const service = (body.service ?? "").toString().trim().slice(0, 80);
  const propertyType = (body.propertyType ?? "").toString().trim().slice(0, 60);
  const area = (body.area ?? "").toString().trim().slice(0, 80);
  const preferredDate = (body.preferredDate ?? "").toString().trim().slice(0, 40);
  const sourceRaw = (body.source ?? "contact").toString().trim();
  const source = (VALID_SOURCES as readonly string[]).includes(sourceRaw) ? sourceRaw : "other";
  const page = (body.page ?? "").toString().trim().slice(0, 200);
  const captchaToken = (body.captchaToken ?? "").toString().trim();

  if (!name && !phone && !email) {
    return NextResponse.json(
      { error: "Please provide at least a name, phone number, or email." },
      { status: 400 },
    );
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "127.0.0.1";
  const ua = req.headers.get("user-agent") ?? "";
  const ipHash = await hashString(ip + (process.env.IP_HASH_SALT ?? "homzcare"));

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
  const captchaResult = await verifyCaptcha(captchaToken, ip);
  if (!captchaResult.success) {
    return NextResponse.json(
      { error: captchaResult.error || "Security verification failed. Please try again." },
      { status: 400 }
    );
  }

  // 3. Generate Reference ID
  const refRandom = Math.floor(100000 + Math.random() * 900000);
  const referenceId = `REF-HC-${refRandom}`;

  let insertedId: number | undefined;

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
        ipHash: ipHash || null,
        userAgent: ua.slice(0, 1000) || null,
      })
      .returning({ id: leads.id });

    insertedId = inserted?.id;
  } catch (err) {
    console.warn("DB insert unavailable or failed, proceeding with fallback lead dispatch:", err);
  }

  // 4. Record successful submission to lock 3-minute server cooldown
  recordServerSubmission(ipHash);

  // Fire-and-forget webhook
  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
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
    }).catch(() => undefined);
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
  return NextResponse.json({ ok: true, route: "leads", method: "POST" });
}
