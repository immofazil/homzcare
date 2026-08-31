"use client";

import { useState, useCallback } from "react";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/data";
import { useGlobalFormRateLimit } from "@/hooks/useGlobalFormRateLimit";
import { CaptchaWidget } from "@/components/captcha-widget";
import { HiOutlineCheckCircle, HiOutlineClock, HiOutlineExclamationCircle } from "react-icons/hi2";

type Variant = "callback" | "quote" | "service" | "area" | "contact";

export function LeadForm({
  variant = "contact",
  source = "contact",
  areaName,
  serviceSlug,
  compact = false,
}: {
  variant?: Variant;
  source?: string;
  areaName?: string;
  serviceSlug?: string;
  compact?: boolean;
}) {
  const { canSubmit, formattedRemainingTime, startCooldown } = useGlobalFormRateLimit(180000);

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [referenceId, setReferenceId] = useState<string>("");
  const [captchaToken, setCaptchaToken] = useState<string>("");

  // Inline Validation States
  const [phoneVal, setPhoneVal] = useState<string>("");
  const [phoneError, setPhoneError] = useState<string>("");
  const [nameVal, setNameVal] = useState<string>("");
  const [nameError, setNameError] = useState<string>("");
  const [serviceVal, setServiceVal] = useState<string>(serviceSlug ?? "");
  const [serviceError, setServiceError] = useState<string>("");

  const handleCaptchaVerify = useCallback((token: string) => {
    setCaptchaToken(token);
  }, []);

  const validatePhone = (value: string): boolean => {
    const cleaned = value.replace(/[\s\-\(\)\+]/g, "");
    if (!cleaned) {
      setPhoneError("Phone number is required");
      return false;
    }
    if (cleaned.length < 7 || !/^\d+$/.test(cleaned)) {
      setPhoneError("Please enter a valid phone number (min 7 digits)");
      return false;
    }
    setPhoneError("");
    return true;
  };

  const validateName = (value: string): boolean => {
    if (!value.trim()) {
      setNameError("Full name is required");
      return false;
    }
    setNameError("");
    return true;
  };

  const validateService = (value: string): boolean => {
    if (!value || value.trim() === "") {
      setServiceError("Please select a service needed");
      return false;
    }
    setServiceError("");
    return true;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!canSubmit) {
      setErrorMsg(`Please wait ${formattedRemainingTime} before sending another request.`);
      return;
    }

    const isNameValid = validateName(nameVal);
    const isPhoneValid = validatePhone(phoneVal);
    const isServiceValid = validateService(serviceVal);
    if (!isNameValid || !isPhoneValid || !isServiceValid) {
      return;
    }

    setStatus("submitting");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload: Record<string, string> = {};
    data.forEach((v, k) => {
      payload[k] = String(v);
    });

    payload.source = source;
    payload.service = serviceVal;
    if (areaName) payload.area = areaName;
    payload.page = typeof window !== "undefined" ? window.location.pathname : "";
    payload.captchaToken = captchaToken;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const body = await res.json().catch(() => ({}));

      if (res.status === 429) {
        const retrySec = body.retryAfterSeconds || 180;
        startCooldown(retrySec);
        setStatus("idle");
        setErrorMsg(body.error || `Please wait ${formattedRemainingTime} before sending another request.`);
        return;
      }

      if (!res.ok) {
        throw new Error(body.error ?? "Submission failed. Please try again.");
      }

      // Successful submission
      setReferenceId(body.referenceId || `REF-HC-${Math.floor(100000 + Math.random() * 900000)}`);
      setStatus("success");
      form.reset();
      setNameVal("");
      setPhoneVal("");
      setServiceVal(serviceSlug ?? "");

      // Start global 3-minute cooldown across all pages & tabs
      startCooldown(180);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again or call us.");
    }
  };

  const titleMap: Record<Variant, string> = {
    callback: "Request a Callback",
    quote: "Get a Free Quote",
    service: "Book This Service",
    area: `Get a Quote in ${areaName ?? "Dubai"}`,
    contact: "Send Us a Message",
  };

  const subMap: Record<Variant, string> = {
    callback: "Share your details and we will call you within 30 minutes during business hours.",
    quote: "Share a few details. We send a written quote the same day.",
    service: "Confirm your details. We confirm a slot within 30 minutes.",
    area: `Tell us about the job. Same-day service available across ${areaName ?? "Dubai"}.`,
    contact: "Use the form or call us. We respond during business hours within 30 minutes.",
  };

  const messagePlaceholder =
    variant === "callback"
      ? "Tell us about the issue and your preferred time, if any."
      : "Tell us a bit about the job or issue";

  const buttonText =
    variant === "callback"
      ? "Request a Callback"
      : variant === "quote"
      ? "Get a Free Quote"
      : "Send My Request";

  return (
    <div
      className={`h-full rounded-2xl border border-line bg-white p-6 sm:p-8 ${compact ? "" : "shadow-[0_8px_30px_-12px_rgba(27,58,107,0.12)]"} flex flex-col justify-between`}
    >
      <div>
        <h3 className="text-xl sm:text-2xl font-bold text-navy">{titleMap[variant]}</h3>
        <p className="mt-1.5 text-sm text-ink-soft">{subMap[variant]}</p>

        {/* Global Cooldown Warning Banner */}
        {!canSubmit && status !== "success" && (
          <div className="mt-4 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-900 text-xs flex items-center gap-2.5">
            <HiOutlineClock className="text-amber-600 text-base shrink-0" />
            <span>
              <strong>Rate limit active:</strong> Please wait <strong>{formattedRemainingTime}</strong> before sending another request.
            </span>
          </div>
        )}

        {/* Success State View */}
        {status === "success" ? (
          <div className="mt-6 p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-center animate-fade-in">
            <div className="h-12 w-12 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-2xl mb-3 shadow-inner">
              <HiOutlineCheckCircle />
            </div>
            <h4 className="text-lg font-bold text-navy">Request received!</h4>
            <p className="text-sm text-ink-soft mt-1.5">
              We will contact you shortly within 30 minutes during business hours.
            </p>
            {referenceId && (
              <div className="mt-4 inline-block px-3.5 py-1.5 bg-white rounded-lg border border-emerald-300 shadow-2xs">
                <span className="text-xs font-medium text-ink-mute">Reference ID: </span>
                <span className="text-xs font-mono font-bold text-navy">{referenceId}</span>
              </div>
            )}
            <div className="mt-6 pt-4 border-t border-emerald-200/60 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={`tel:${siteConfig.phone.primary}`}
                className="text-xs font-bold text-navy hover:text-green underline"
              >
                Need immediate help? Call {siteConfig.phone.primaryDisplay}
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate autoComplete="off">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor={`${variant}-name`} className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5">
                  Full name <span className="text-red-500">*</span>
                </label>
                <input
                  id={`${variant}-name`}
                  name="name"
                  value={nameVal}
                  onChange={(e) => {
                    setNameVal(e.target.value);
                    if (nameError) validateName(e.target.value);
                  }}
                  onBlur={(e) => validateName(e.target.value)}
                  required
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  data-lpignore="true"
                  data-form-type="other"
                  placeholder="Your name"
                  className={`w-full h-11 px-3.5 py-2.5 rounded-lg border ${
                    nameError ? "border-red-500 bg-red-50/20" : "border-line bg-white"
                  } text-sm text-ink transition-all focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15`}
                />
                {nameError && (
                  <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1 font-medium">
                    <HiOutlineExclamationCircle className="shrink-0" /> {nameError}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor={`${variant}-phone`} className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5">
                  Phone <span className="text-red-500">*</span>
                </label>
                <input
                  id={`${variant}-phone`}
                  name="phone"
                  type="tel"
                  value={phoneVal}
                  onChange={(e) => {
                    setPhoneVal(e.target.value);
                    if (phoneError) validatePhone(e.target.value);
                  }}
                  onBlur={(e) => validatePhone(e.target.value)}
                  required
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  data-lpignore="true"
                  data-form-type="other"
                  placeholder="+971 5x xxx xxxx"
                  className={`w-full h-11 px-4 py-2.5 rounded-lg border ${
                    phoneError ? "border-red-500 bg-red-50/20" : "border-line bg-white"
                  } text-sm text-ink transition-all focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15`}
                />
                {phoneError && (
                  <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1 font-medium">
                    <HiOutlineExclamationCircle className="shrink-0" /> {phoneError}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor={`${variant}-email`} className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5">
                Email (optional)
              </label>
              <input
                id={`${variant}-email`}
                name="email"
                type="email"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                data-lpignore="true"
                data-form-type="other"
                placeholder="you@example.com"
                className="w-full h-11 px-3.5 py-2.5 rounded-lg border border-line bg-white text-sm text-ink transition-all focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15"
              />
            </div>

            <div>
              <label htmlFor={`${variant}-service`} className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5">
                Service needed <span className="text-red-500">*</span>
              </label>
              <select
                id={`${variant}-service`}
                name="service"
                value={serviceVal}
                onChange={(e) => {
                  setServiceVal(e.target.value);
                  if (serviceError) validateService(e.target.value);
                }}
                required
                className={`w-full h-11 px-3.5 py-2.5 rounded-lg border bg-white text-sm transition-all focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15 cursor-pointer ${
                  serviceError ? "border-red-500 ring-1 ring-red-500/30" : "border-line"
                } ${!serviceVal ? "text-gray-400" : "text-ink font-medium"}`}
              >
                <option value="" disabled className="text-gray-400">
                  Select a service
                </option>
                {services.map((s) => (
                  <option key={s.slug} value={s.slug} className="text-ink">
                    {s.shortName}
                  </option>
                ))}
                <option value="other" className="text-ink">Something else</option>
              </select>
              {serviceError && (
                <p className="mt-1 text-xs text-red-500 font-medium flex items-center gap-1">
                  <HiOutlineExclamationCircle className="h-3.5 w-3.5 shrink-0" /> {serviceError}
                </p>
              )}
            </div>

            {variant === "contact" && (
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={`${variant}-property`} className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5">
                    Property type
                  </label>
                  <select
                    id={`${variant}-property`}
                    name="propertyType"
                    defaultValue=""
                    className="w-full h-11 px-3.5 py-2.5 rounded-lg border border-line bg-white text-sm text-ink transition-all focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15 cursor-pointer"
                  >
                    <option value="" disabled hidden>Select property type</option>
                    <option value="villa">Villa</option>
                    <option value="apartment">Apartment</option>
                    <option value="office">Office</option>
                    <option value="retail">Retail</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor={`${variant}-date`} className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5">
                    Preferred date
                  </label>
                  <input
                    id={`${variant}-date`}
                    name="preferredDate"
                    type="date"
                    className="w-full h-11 px-3.5 py-2.5 rounded-lg border border-line bg-white text-sm text-ink transition-all focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15"
                  />
                </div>
              </div>
            )}

            <div>
              <label htmlFor={`${variant}-message`} className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5">
                Message
              </label>
              <textarea
                id={`${variant}-message`}
                name="message"
                rows={3}
                placeholder={messagePlaceholder}
                className="w-full p-3.5 rounded-lg border border-line bg-white text-sm text-ink transition-all focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15 resize-none"
              />
            </div>

            {/* Anti-Spam Security & Captcha */}
            <CaptchaWidget onVerify={handleCaptchaVerify} />

            <div className="pt-1">
              <button
                type="submit"
                disabled={!canSubmit || status === "submitting"}
                className={`btn btn-primary w-full !py-3.5 text-base font-bold shadow-md hover:shadow-lg transition-all cursor-pointer ${
                  !canSubmit ? "!bg-slate-400 !border-slate-400 cursor-not-allowed text-white" : ""
                }`}
              >
                {status === "submitting"
                  ? "Sending..."
                  : !canSubmit
                  ? `Please wait (${formattedRemainingTime})`
                  : buttonText}
              </button>
            </div>

            {/* Privacy Note directly under button */}
            <p className="text-[11.5px] text-ink-mute text-center leading-relaxed">
              By submitting, you agree to be contacted by phone or WhatsApp. We do not share your details.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <span className="px-2.5 py-1 bg-soft text-ink-mute rounded-full text-[11px] font-semibold border border-line/60">Licensed</span>
              <span className="px-2.5 py-1 bg-soft text-ink-mute rounded-full text-[11px] font-semibold border border-line/60">Insured</span>
              <span className="px-2.5 py-1 bg-soft text-ink-mute rounded-full text-[11px] font-semibold border border-line/60">24/7 Support</span>
              <span className="px-2.5 py-1 bg-soft text-ink-mute rounded-full text-[11px] font-semibold border border-line/60">Same-Day Service</span>
            </div>

            {status === "error" && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-600 text-center">
                {errorMsg}{" "}
                <a href={`tel:${siteConfig.phone.primary}`} className="underline font-bold">
                  Call us
                </a>{" "}
                if this keeps happening.
              </div>
            )}
          </form>
        )}
      </div>
    </div>
  );
}

export default LeadForm;
