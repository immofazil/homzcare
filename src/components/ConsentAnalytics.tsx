"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  CONSENT_CHANGE_EVENT,
  getCookieConsent,
  type CookieConsentState,
} from "@/lib/cookie-consent";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "";
const GA_SCRIPT_ID = "homzcare-ga4-script";

type GtagCommand = (...args: unknown[]) => void;

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: GtagCommand;
};

function buildConsentModePayload(state: CookieConsentState | null) {
  return {
    analytics_storage: state?.performance ? "granted" : "denied",
    ad_storage: state?.marketing ? "granted" : "denied",
    ad_user_data: state?.marketing ? "granted" : "denied",
    ad_personalization: state?.marketing ? "granted" : "denied",
    functionality_storage: state?.preferences ? "granted" : "denied",
  } as const;
}

function ensureGtagInitialized(gaId: string, state: CookieConsentState) {
  const win = window as AnalyticsWindow;
  win.dataLayer = win.dataLayer || [];
  if (!win.gtag) {
    win.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      win.dataLayer?.push(arguments);
    };
    win.gtag("consent", "default", buildConsentModePayload(state));
    win.gtag("js", new Date());
    win.gtag("config", gaId, { send_page_view: false });
  } else {
    win.gtag("consent", "update", buildConsentModePayload(state));
  }
}

export function ConsentAnalytics() {
  const pathname = usePathname();
  const [consent, setConsent] = useState<CookieConsentState | null>(null);
  const [initialized, setInitialized] = useState(false);
  const lastTrackedPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;

    setConsent(getCookieConsent());

    const handleConsentChange = (event: Event) => {
      const customEvent = event as CustomEvent<CookieConsentState>;
      setConsent(customEvent.detail ?? getCookieConsent());
    };

    window.addEventListener(CONSENT_CHANGE_EVENT, handleConsentChange);
    return () => {
      window.removeEventListener(CONSENT_CHANGE_EVENT, handleConsentChange);
    };
  }, []);

  useEffect(() => {
    if (!GA_MEASUREMENT_ID || !consent) return;

    const win = window as AnalyticsWindow;

    if (!consent.performance) {
      if (win.gtag) {
        win.gtag("consent", "update", buildConsentModePayload(consent));
      }
      return;
    }

    ensureGtagInitialized(GA_MEASUREMENT_ID, consent);

    if (!document.getElementById(GA_SCRIPT_ID)) {
      const script = document.createElement("script");
      script.id = GA_SCRIPT_ID;
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
      document.head.appendChild(script);
    }

    setInitialized(true);
  }, [consent]);

  useEffect(() => {
    if (!GA_MEASUREMENT_ID || !initialized || !consent?.performance || !pathname) {
      return;
    }

    if (lastTrackedPathRef.current === pathname) return;

    const win = window as AnalyticsWindow;
    if (!win.gtag) return;

    win.gtag("event", "page_view", {
      page_path: pathname,
      page_location: window.location.href,
      page_title: document.title,
    });
    lastTrackedPathRef.current = pathname;
  }, [pathname, initialized, consent?.performance]);

  if (!GA_MEASUREMENT_ID) {
    return null;
  }

  return null;
}
