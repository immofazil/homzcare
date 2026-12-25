export type CookieConsentChoice = "all" | "essential" | "custom";

export type CookieConsentCategories = {
  essential: true;
  performance: boolean;
  preferences: boolean;
  marketing: boolean;
};

export type CookieConsentState = CookieConsentCategories & {
  choice: CookieConsentChoice;
  updatedAt: string;
};

export const CONSENT_COOKIE_NAME = "homzcare_consent";
export const CONSENT_STORAGE_KEY = "homzcare_cookie_consent";
export const CONSENT_CHANGE_EVENT = "homzcare:consent-change";
export const CONSENT_OPEN_EVENT = "homzcare:consent-open";

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

export function buildConsentState(
  categories: Partial<Omit<CookieConsentCategories, "essential">>
): CookieConsentState {
  const performance = Boolean(categories.performance);
  const preferences = Boolean(categories.preferences);
  const marketing = Boolean(categories.marketing);

  const choice: CookieConsentChoice =
    performance && preferences && marketing
      ? "all"
      : !performance && !preferences && !marketing
        ? "essential"
        : "custom";

  return {
    choice,
    essential: true,
    performance,
    preferences,
    marketing,
    updatedAt: new Date().toISOString(),
  };
}

export function getCookieConsent(): CookieConsentState | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<CookieConsentState>;
      if (parsed.choice === "all" || parsed.choice === "essential" || parsed.choice === "custom") {
        return {
          choice: parsed.choice,
          essential: true,
          performance: Boolean(parsed.performance),
          preferences: Boolean(parsed.preferences),
          marketing: Boolean(parsed.marketing),
          updatedAt: parsed.updatedAt || new Date().toISOString(),
        };
      }
    }
  } catch {
    // Ignore storage errors and fall back to reading document.cookie
  }

  const cookieEntry = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${CONSENT_COOKIE_NAME}=`));

  if (!cookieEntry) return null;
  const value = cookieEntry.split("=")[1];
  if (value === "all") {
    return buildConsentState({ performance: true, preferences: true, marketing: true });
  }
  if (value === "essential" || value === "declined") {
    return buildConsentState({ performance: false, preferences: false, marketing: false });
  }
  if (value === "custom") {
    return buildConsentState({ performance: false, preferences: false, marketing: false });
  }

  return null;
}

export function setCookieConsent(
  input: "all" | "essential" | Omit<CookieConsentCategories, "essential">
): CookieConsentState {
  const state =
    input === "all"
      ? buildConsentState({ performance: true, preferences: true, marketing: true })
      : input === "essential"
        ? buildConsentState({ performance: false, preferences: false, marketing: false })
        : buildConsentState(input);

  if (typeof window !== "undefined") {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${CONSENT_COOKIE_NAME}=${state.choice}; Path=/; Max-Age=${ONE_YEAR_SECONDS}; SameSite=Lax${secure}`;

    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors; the cookie still persists the choice.
    }

    if (!state.preferences) {
      try {
        window.localStorage.removeItem("homzcare_recent_searches");
      } catch {
        // Ignore storage errors
      }
    }

    window.dispatchEvent(new CustomEvent<CookieConsentState>(CONSENT_CHANGE_EVENT, { detail: state }));
  }

  return state;
}

export function openCookiePreferences(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
}
