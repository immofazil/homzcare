import { createHmac, randomBytes } from "node:crypto";
import { isIP } from "node:net";

/**
 * Address of the visitor, or null if it cannot be trusted.
 *
 * Visitors can send their own `x-forwarded-for`, and each proxy adds the address it
 * saw to the end. Only the entries added by our own proxies are trustworthy, so count
 * from the right. TRUSTED_PROXY_COUNT is how many proxies sit in front of the site:
 * 1 for most hosts, 2 for a CDN such as Cloudflare in front of the host's own proxy.
 */
export function getClientIp(headers: Headers): string | null {
  const configured = Number.parseInt(process.env.TRUSTED_PROXY_COUNT ?? "", 10);
  const proxies = configured >= 1 ? configured : 1;
  const entries = (headers.get("x-forwarded-for") ?? "").split(",").map((entry) => entry.trim());
  const candidate = entries.at(-proxies) ?? "";
  return isIP(candidate) ? candidate : null;
}

// Used when IP_HASH_SALT is not set. It changes on every restart and is never stored.
const temporarySalt = randomBytes(32).toString("hex");

/** One-way hash of an address, so the address itself is never kept. */
export function hashIp(ip: string): string {
  return createHmac("sha256", process.env.IP_HASH_SALT?.trim() || temporarySalt)
    .update(ip)
    .digest("hex")
    .slice(0, 32);
}
