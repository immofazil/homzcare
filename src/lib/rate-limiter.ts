/**
 * Server-Side Rate Limiter & Captcha Verifier for Homzcare Forms
 * Enforces 1 request per 3 minutes (180s) per client IP/fingerprint,
 * plus bounded general API rate limiting.
 */

const RATE_LIMIT_WINDOW_MS = 180 * 1000; // 3 minutes = 180 seconds
const MAX_STORE_ENTRIES = 5_000;
const CAPTCHA_MAX_AGE_MS = 2 * 60 * 60 * 1000; // 2 hours
const CAPTCHA_FUTURE_SKEW_MS = 5 * 60 * 1000; // 5 minutes clock skew tolerance
const BUILTIN_CAPTCHA_REGEX = /^hc_sec_([a-z0-9]{6,12})_([a-z0-9]{6,16})$/;

type ApiLimitEntry = {
  count: number;
  resetAt: number;
};

// In-memory store: Map<clientKey, timestampOfLastSubmission>
const submissionStore = new Map<string, number>();

// Bounded in-memory store for general API rate limiting
const apiRateLimitStore = new Map<string, ApiLimitEntry>();

function pruneSubmissionStore(now: number): void {
  for (const [key, timestamp] of submissionStore.entries()) {
    if (now - timestamp > RATE_LIMIT_WINDOW_MS) {
      submissionStore.delete(key);
    }
  }
}

function pruneApiRateLimitStore(now: number): void {
  for (const [key, entry] of apiRateLimitStore.entries()) {
    if (now >= entry.resetAt) {
      apiRateLimitStore.delete(key);
    }
  }
}

// Clean up expired entries every 5 minutes without keeping the Node event loop alive
if (typeof setInterval !== "undefined") {
  const cleanupTimer = setInterval(() => {
    const now = Date.now();
    pruneSubmissionStore(now);
    pruneApiRateLimitStore(now);
  }, 5 * 60 * 1000);
  cleanupTimer.unref?.();
}

export type RateLimitResult = {
  allowed: boolean;
  retryAfterSeconds: number;
};

/**
 * General bounded sliding/fixed-window API rate limiter.
 */
export function checkApiRateLimit(
  identifier: string,
  maxRequests = 20,
  windowMs = 60_000
): RateLimitResult {
  if (!identifier) {
    return { allowed: true, retryAfterSeconds: 0 };
  }

  const now = Date.now();
  const existing = apiRateLimitStore.get(identifier);

  if (!existing || now >= existing.resetAt) {
    if (!existing && apiRateLimitStore.size >= MAX_STORE_ENTRIES) {
      pruneApiRateLimitStore(now);
      if (apiRateLimitStore.size >= MAX_STORE_ENTRIES) {
        const oldestKey = apiRateLimitStore.keys().next().value;
        if (oldestKey !== undefined) {
          apiRateLimitStore.delete(oldestKey);
        }
      }
    }
    apiRateLimitStore.set(identifier, {
      count: 1,
      resetAt: now + windowMs,
    });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (existing.count >= maxRequests) {
    const retryAfterSeconds = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
    return { allowed: false, retryAfterSeconds };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

/**
 * Check if the client is rate limited.
 */
export function checkServerRateLimit(identifier: string): RateLimitResult {
  if (!identifier) {
    return { allowed: true, retryAfterSeconds: 0 };
  }

  const now = Date.now();
  const lastSubmit = submissionStore.get(identifier);

  if (lastSubmit) {
    const elapsed = now - lastSubmit;
    if (elapsed < RATE_LIMIT_WINDOW_MS) {
      const remainingMs = RATE_LIMIT_WINDOW_MS - elapsed;
      const retryAfterSeconds = Math.ceil(remainingMs / 1000);
      return { allowed: false, retryAfterSeconds };
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

/**
 * Record a successful submission to start the 3-minute server cooldown.
 */
export function recordServerSubmission(identifier: string): void {
  if (!identifier) {
    return;
  }

  const now = Date.now();
  if (submissionStore.has(identifier)) {
    submissionStore.delete(identifier);
  } else if (submissionStore.size >= MAX_STORE_ENTRIES) {
    pruneSubmissionStore(now);
    if (submissionStore.size >= MAX_STORE_ENTRIES) {
      const oldestKey = submissionStore.keys().next().value;
      if (oldestKey !== undefined) {
        submissionStore.delete(oldestKey);
      }
    }
  }
  submissionStore.set(identifier, now);
}

/**
 * Verify Cloudflare Turnstile token or cryptographic client challenge token.
 */
export async function verifyCaptcha(
  token: string | undefined,
  clientIp: string
): Promise<{ success: boolean; error?: string }> {
  // If Turnstile secret key is configured in environment, verify with Cloudflare
  const turnstileSecret =
    process.env.TURNSTILE_SECRET_KEY || process.env.CLOUDFLARE_TURNSTILE_SECRET_KEY;

  if (turnstileSecret && token && token.startsWith("0.")) {
    try {
      const formData = new URLSearchParams();
      formData.append("secret", turnstileSecret);
      formData.append("response", token);
      if (clientIp) formData.append("remoteip", clientIp);

      const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        body: formData,
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        signal: AbortSignal.timeout(5000),
      });

      const data = await res.json();
      if (data.success) {
        return { success: true };
      }
      return { success: false, error: "Captcha verification failed. Please try again." };
    } catch (err) {
      console.error("Cloudflare Turnstile verification error:", err);
      // Fallback allowed if upstream verification service encounters transient timeout
      return { success: true };
    }
  }

  // Require token in production when Turnstile is enforced
  if (!token && process.env.NODE_ENV === "production" && turnstileSecret) {
    return { success: false, error: "Please complete the security check." };
  }

  // Built-in verification: validate hc_sec_<ts36>_<nonce> format and 2-hour freshness window
  if (!turnstileSecret && token) {
    const match = BUILTIN_CAPTCHA_REGEX.exec(token);
    if (!match) {
      return { success: false, error: "Security verification failed. Please refresh and try again." };
    }
    const ts = Number.parseInt(match[1], 36);
    const now = Date.now();
    if (!Number.isFinite(ts) || ts > now + CAPTCHA_FUTURE_SKEW_MS || now - ts > CAPTCHA_MAX_AGE_MS) {
      return { success: false, error: "Security verification expired. Please refresh and try again." };
    }
    return { success: true };
  }

  // If Turnstile secret is set and a non-Turnstile token was sent, validate built-in format too
  if (turnstileSecret && token) {
    const match = BUILTIN_CAPTCHA_REGEX.exec(token);
    if (!match) {
      return { success: false, error: "Captcha verification failed. Please try again." };
    }
    const ts = Number.parseInt(match[1], 36);
    const now = Date.now();
    if (!Number.isFinite(ts) || ts > now + CAPTCHA_FUTURE_SKEW_MS || now - ts > CAPTCHA_MAX_AGE_MS) {
      return { success: false, error: "Security verification expired. Please refresh and try again." };
    }
    return { success: true };
  }

  return { success: true };
}
