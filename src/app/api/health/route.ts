import { db } from "@/db";
import { getClientIp } from "@/lib/client-ip";
import { checkApiRateLimit } from "@/lib/rate-limiter";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const ip = getClientIp(req.headers) ?? "unknown";
  const rateLimit = checkApiRateLimit(`health:${ip}`, 30, 60_000);
  if (!rateLimit.allowed) {
    return Response.json(
      { ok: false, error: "Too many requests" },
      {
        status: 429,
        headers: {
          "Cache-Control": "no-store",
          "Retry-After": rateLimit.retryAfterSeconds.toString(),
        },
      }
    );
  }

  try {
    await db.execute(sql`select 1`);
    return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json(
      { ok: false },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
