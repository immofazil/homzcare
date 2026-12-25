import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/site-config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
const THROTTLE_WINDOW_MS = 60_000;
const MAX_URLS = 100;
const UPSTREAM_TIMEOUT_MS = 8_000;

let lastSubmissionTimestamp = 0;

function verifyBearerToken(authHeader: string | null, expectedSecret: string): boolean {
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return false;
  }
  const provided = authHeader.slice("Bearer ".length).trim();
  if (!provided) return false;

  const providedBuf = Buffer.from(provided, "utf8");
  const expectedBuf = Buffer.from(expectedSecret, "utf8");
  if (providedBuf.length !== expectedBuf.length) {
    return false;
  }
  return timingSafeEqual(providedBuf, expectedBuf);
}

function isValidSiteUrl(candidate: unknown, siteOrigin: string): candidate is string {
  if (typeof candidate !== "string" || candidate.trim().length === 0) {
    return false;
  }
  if (!candidate.startsWith(siteConfig.url)) {
    return false;
  }
  try {
    const parsed = new URL(candidate);
    return parsed.origin === siteOrigin;
  } catch {
    return false;
  }
}

export async function GET(): Promise<NextResponse> {
  return NextResponse.json(
    { error: "Method Not Allowed" },
    {
      status: 405,
      headers: { Allow: "POST" },
    }
  );
}

export async function POST(request: Request): Promise<NextResponse> {
  const key = process.env.INDEXNOW_KEY?.trim();
  const adminSecret = process.env.INDEXNOW_ADMIN_SECRET?.trim();

  if (!key || !adminSecret) {
    return NextResponse.json(
      { error: "IndexNow is not configured on this server." },
      { status: 503 }
    );
  }

  if (!verifyBearerToken(request.headers.get("authorization"), adminSecret)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const now = Date.now();
  const elapsed = now - lastSubmissionTimestamp;
  if (lastSubmissionTimestamp > 0 && elapsed < THROTTLE_WINDOW_MS) {
    const retryAfterSeconds = Math.ceil((THROTTLE_WINDOW_MS - elapsed) / 1000);
    return NextResponse.json(
      { error: "Rate limit exceeded. Please wait before submitting again." },
      {
        status: 429,
        headers: { "Retry-After": String(retryAfterSeconds) },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  if (
    !body ||
    typeof body !== "object" ||
    !("urls" in body) ||
    !Array.isArray((body as { urls: unknown }).urls)
  ) {
    return NextResponse.json(
      { error: "Request body must include a non-empty 'urls' array." },
      { status: 400 }
    );
  }

  const rawUrls = (body as { urls: unknown[] }).urls;
  if (rawUrls.length === 0 || rawUrls.length > MAX_URLS) {
    return NextResponse.json(
      { error: `'urls' must contain between 1 and ${MAX_URLS} URLs.` },
      { status: 400 }
    );
  }

  const siteUrl = new URL(siteConfig.url);
  if (!rawUrls.every((item) => isValidSiteUrl(item, siteUrl.origin))) {
    return NextResponse.json(
      { error: `Every URL must be a valid URL starting with ${siteConfig.url}.` },
      { status: 400 }
    );
  }

  const urlList = rawUrls as string[];
  lastSubmissionTimestamp = Date.now();

  try {
    const response = await fetch(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: siteUrl.host,
        key,
        keyLocation: `${siteConfig.url}/indexnow-key.txt`,
        urlList,
      }),
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          ok: false,
          submitted: urlList.length,
          upstreamStatus: response.status,
          error: "IndexNow rejected the submission.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        submitted: urlList.length,
        upstreamStatus: response.status,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        submitted: urlList.length,
        error: "Failed to reach IndexNow endpoint.",
      },
      { status: 502 }
    );
  }
}
