"use client";

import React, { useState, useRef, useCallback } from "react";
import { siteConfig } from "@/lib/site-config";
import { useGlobalFormRateLimit } from "@/hooks/useGlobalFormRateLimit";
import { CaptchaWidget } from "@/components/captcha-widget";
import {
  HiOutlineCheckCircle,
  HiOutlineExclamationCircle,
} from "react-icons/hi2";

const SERVICE_OPTIONS = [
  { label: "Smart Home Services", value: "smart-home" },
  { label: "CCTV & Surveillance", value: "cctv-surveillance" },
  { label: "Access Control", value: "access-control" },
  { label: "Smart Lighting", value: "smart-lighting" },
  { label: "Home Automation", value: "home-automation" },
  { label: "AC & Energy Management", value: "ac-energy-management" },
  { label: "Audio & Video Solutions", value: "audio-video" },
  { label: "Maintenance & Support", value: "maintenance-support" },
  { label: "Other", value: "other" },
];

const PROPERTY_OPTIONS = [
  { label: "Villa", value: "villa" },
  { label: "Apartment", value: "apartment" },
  { label: "Townhouse", value: "townhouse" },
  { label: "Office", value: "office" },
  { label: "Commercial", value: "commercial" },
];

export function ContactForm() {
  const { canSubmit, formattedRemainingTime, startCooldown } = useGlobalFormRateLimit(180000);

  // Form values
  const [nameVal, setNameVal] = useState("");
  const [phoneVal, setPhoneVal] = useState("");
  const [emailVal, setEmailVal] = useState("");
  const [serviceVal, setServiceVal] = useState("");
  const [propertyVal, setPropertyVal] = useState("villa");
  
  // Default to today in YYYY-MM-DD
  const todayStr = new Date().toISOString().split("T")[0];
  const [dateVal, setDateVal] = useState(todayStr);
  const [messageVal, setMessageVal] = useState("");

  // Inline Validation Error states
  const [nameError, setNameError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [serviceError, setServiceError] = useState("");
  const [messageError, setMessageError] = useState("");

  // Refs for auto-focusing the first invalid field
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const serviceRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  // Submission States
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [referenceId, setReferenceId] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");

  const handleCaptchaVerify = useCallback((token: string) => {
    setCaptchaToken(token);
  }, []);

  // Validation functions
  const validateName = (val: string): boolean => {
    if (!val.trim() || val.trim().length < 2) {
      setNameError("Please enter your full name.");
      return false;
    }
    setNameError("");
    return true;
  };

  const validatePhone = (val: string): boolean => {
    const cleaned = val.replace(/[\s\-\(\)\+]/g, "");
    if (!cleaned) {
      setPhoneError("Please enter your phone number.");
      return false;
    }
    if (cleaned.length < 7 || !/^\d+$/.test(cleaned)) {
      setPhoneError("Please enter a valid phone number.");
      return false;
    }
    setPhoneError("");
    return true;
  };

  const validateEmail = (val: string): boolean => {
    if (!val.trim()) {
      setEmailError("");
      return true;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(val.trim())) {
      setEmailError("Please enter a valid email address.");
      return false;
    }
    setEmailError("");
    return true;
  };

  const validateService = (val: string): boolean => {
    if (!val || val.trim() === "") {
      setServiceError("Please select a service.");
      return false;
    }
    setServiceError("");
    return true;
  };

  const validateMessage = (val: string): boolean => {
    if (!val.trim() || val.trim().length < 5) {
      setMessageError("Please enter a message (min 5 characters).");
      return false;
    }
    setMessageError("");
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
    const isEmailValid = validateEmail(emailVal);
    const isServiceValid = validateService(serviceVal);
    const isMessageValid = validateMessage(messageVal);

    // Auto-focus first invalid input
    if (!isNameValid) {
      nameRef.current?.focus();
      return;
    }
    if (!isPhoneValid) {
      phoneRef.current?.focus();
      return;
    }
    if (!isEmailValid) {
      emailRef.current?.focus();
      return;
    }
    if (!isServiceValid) {
      serviceRef.current?.focus();
      return;
    }
    if (!isMessageValid) {
      messageRef.current?.focus();
      return;
    }

    setStatus("submitting");
    setErrorMsg("");

    const payload = {
      name: nameVal.trim(),
      phone: phoneVal.trim(),
      email: emailVal.trim() || undefined,
      service: serviceVal,
      propertyType: propertyVal,
      preferredDate: dateVal,
      message: messageVal.trim(),
      source: "contact_page",
      captchaToken: captchaToken || undefined,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.message || data.error || "Failed to send request. Please try again.");
      }

      const generatedRef = data.referenceId || `HC-${Date.now().toString().slice(-6)}`;
      setReferenceId(generatedRef);
      setStatus("success");
      startCooldown();
    } catch (err: unknown) {
      setStatus("error");
      const message = err instanceof Error ? err.message : "Something went wrong. Please call us directly.";
      setErrorMsg(message);
    }
  };

  const handleReset = () => {
    setNameVal("");
    setPhoneVal("");
    setEmailVal("");
    setServiceVal("");
    setPropertyVal("villa");
    setDateVal(todayStr);
    setMessageVal("");
    setNameError("");
    setPhoneError("");
    setEmailError("");
    setServiceError("");
    setMessageError("");
    setStatus("idle");
    setErrorMsg("");
  };

  return (
    <div className="flex flex-col justify-between h-full">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-navy tracking-tight mb-2">
          Send us a message
        </h2>
        <p className="text-sm text-slate-500 font-normal leading-relaxed mb-6">
          Use the form or call us. We respond during business hours within 30 minutes.
        </p>

        {status === "success" ? (
          <div className="py-8 px-4 text-center rounded-2xl bg-[#16a34a]/[0.06] border border-emerald-500/20" role="status" aria-live="polite">
            <div className="mx-auto h-12 w-12 rounded-full bg-emerald-500/20 text-emerald-600 flex items-center justify-center text-2xl mb-3">
              <HiOutlineCheckCircle className="h-7 w-7" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-navy">
              Thanks! We received your request and will contact you shortly.
            </h3>
            <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
              A certified technician from our Dubai technical operations team will review your project and get in touch within 30 minutes.
            </p>
            {referenceId && (
              <div className="mt-4 inline-block px-3.5 py-1.5 bg-white rounded-lg border border-emerald-300 text-xs text-slate-700 shadow-2xs">
                <span>Reference ID: </span>
                <span className="font-mono font-bold text-navy">{referenceId}</span>
              </div>
            )}
            <div className="mt-6 pt-5 border-t border-emerald-200/50 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="btn btn-outline-primary !py-2.5 !px-5 text-xs font-bold uppercase tracking-wider rounded-lg cursor-pointer"
              >
                Send Another Message
              </button>
              <a
                href={`tel:${siteConfig.phone.primary}`}
                className="text-xs font-bold text-navy hover:text-green underline"
              >
                Need immediate help? Call {siteConfig.phone.primaryDisplay}
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate autoComplete="off">
            {/* Row 1: Name & Property Type */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Name <span className="text-red-500" aria-hidden="true">*</span>
                </label>
                <input
                  ref={nameRef}
                  id="contact-name"
                  name="name"
                  type="text"
                  value={nameVal}
                  onChange={(e) => {
                    setNameVal(e.target.value);
                    if (nameError) validateName(e.target.value);
                  }}
                  onBlur={() => validateName(nameVal)}
                  required
                  aria-required="true"
                  aria-invalid={!!nameError}
                  aria-describedby={nameError ? "contact-name-error" : undefined}
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  data-lpignore="true"
                  data-form-type="other"
                  placeholder="Your Name"
                  className={`w-full h-11 px-4 py-2.5 rounded-lg border ${
                    nameError
                      ? "border-red-500 bg-red-50/20 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                      : "border-slate-200 bg-slate-50/40 focus:border-navy focus:bg-white focus:ring-2 focus:ring-navy/15"
                  } text-sm text-slate-900 transition-all focus:outline-none placeholder:text-slate-400`}
                />
                {nameError && (
                  <p id="contact-name-error" role="alert" className="text-[11px] text-red-600 mt-1 flex items-center gap-1 font-medium">
                    <HiOutlineExclamationCircle className="shrink-0 h-3.5 w-3.5" aria-hidden="true" />
                    <span>{nameError}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-property"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Property Type
                </label>
                <select
                  id="contact-property"
                  name="propertyType"
                  value={propertyVal}
                  onChange={(e) => setPropertyVal(e.target.value)}
                  className="w-full h-11 px-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50/40 text-sm text-slate-900 font-medium transition-all focus:border-navy focus:bg-white focus:outline-none focus:ring-2 focus:ring-navy/15 cursor-pointer"
                >
                  {PROPERTY_OPTIONS.map((prop) => (
                    <option key={prop.value} value={prop.value}>
                      {prop.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row 2: Phone & Email */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Phone <span className="text-red-500" aria-hidden="true">*</span>
                </label>
                <input
                  ref={phoneRef}
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  value={phoneVal}
                  onChange={(e) => {
                    setPhoneVal(e.target.value);
                    if (phoneError) validatePhone(e.target.value);
                  }}
                  onBlur={() => validatePhone(phoneVal)}
                  required
                  aria-required="true"
                  aria-invalid={!!phoneError}
                  aria-describedby={phoneError ? "contact-phone-error" : undefined}
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  data-lpignore="true"
                  data-form-type="other"
                  placeholder="+971 5x xxx xxxx"
                  className={`w-full h-11 px-4 py-2.5 rounded-lg border ${
                    phoneError
                      ? "border-red-500 bg-red-50/20 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                      : "border-slate-200 bg-slate-50/40 focus:border-navy focus:bg-white focus:ring-2 focus:ring-navy/15"
                  } text-sm text-slate-900 transition-all focus:outline-none placeholder:text-slate-400`}
                />
                {phoneError && (
                  <p id="contact-phone-error" role="alert" className="text-[11px] text-red-600 mt-1 flex items-center gap-1 font-medium">
                    <HiOutlineExclamationCircle className="shrink-0 h-3.5 w-3.5" aria-hidden="true" />
                    <span>{phoneError}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Email <span className="text-slate-400 font-normal">(optional)</span>
                </label>
                <input
                  ref={emailRef}
                  id="contact-email"
                  name="email"
                  type="email"
                  value={emailVal}
                  onChange={(e) => {
                    setEmailVal(e.target.value);
                    if (emailError) validateEmail(e.target.value);
                  }}
                  onBlur={() => validateEmail(emailVal)}
                  aria-invalid={!!emailError}
                  aria-describedby={emailError ? "contact-email-error" : undefined}
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  data-lpignore="true"
                  data-form-type="other"
                  placeholder="Email address"
                  className={`w-full h-11 px-4 py-2.5 rounded-lg border ${
                    emailError
                      ? "border-red-500 bg-red-50/20 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                      : "border-slate-200 bg-slate-50/40 focus:border-navy focus:bg-white focus:ring-2 focus:ring-navy/15"
                  } text-sm text-slate-900 transition-all focus:outline-none placeholder:text-slate-400`}
                />
                {emailError && (
                  <p id="contact-email-error" role="alert" className="text-[11px] text-red-600 mt-1 flex items-center gap-1 font-medium">
                    <HiOutlineExclamationCircle className="shrink-0 h-3.5 w-3.5" aria-hidden="true" />
                    <span>{emailError}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Row 3: Service Needed & Preferred Date */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-service"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Service Needed <span className="text-red-500" aria-hidden="true">*</span>
                </label>
                <select
                  ref={serviceRef}
                  id="contact-service"
                  name="service"
                  value={serviceVal}
                  onChange={(e) => {
                    setServiceVal(e.target.value);
                    if (serviceError) validateService(e.target.value);
                  }}
                  required
                  aria-required="true"
                  aria-invalid={!!serviceError}
                  aria-describedby={serviceError ? "contact-service-error" : undefined}
                  className={`w-full h-11 px-4 py-2.5 rounded-lg border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-navy/15 cursor-pointer ${
                    serviceError
                      ? "border-red-500 bg-red-50/20 focus:border-red-500"
                      : "border-slate-200 bg-slate-50/40 focus:border-navy focus:bg-white"
                  } ${!serviceVal ? "text-slate-400" : "text-slate-900 font-medium"}`}
                >
                  <option value="" disabled>
                    Select service
                  </option>
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value} className="text-slate-900">
                      {opt.label}
                    </option>
                  ))}
                </select>
                {serviceError && (
                  <p id="contact-service-error" role="alert" className="text-[11px] text-red-600 mt-1 flex items-center gap-1 font-medium">
                    <HiOutlineExclamationCircle className="shrink-0 h-3.5 w-3.5" aria-hidden="true" />
                    <span>{serviceError}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-date"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Preferred Date
                </label>
                <input
                  id="contact-date"
                  name="preferredDate"
                  type="date"
                  min={todayStr}
                  value={dateVal}
                  onChange={(e) => setDateVal(e.target.value)}
                  className="w-full h-11 px-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50/40 text-sm text-slate-900 transition-all focus:border-navy focus:bg-white focus:outline-none focus:ring-2 focus:ring-navy/15 cursor-pointer"
                />
              </div>
            </div>

            {/* Row 4: Message */}
            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Message <span className="text-red-500" aria-hidden="true">*</span>
              </label>
              <textarea
                ref={messageRef}
                id="contact-message"
                name="message"
                rows={3}
                value={messageVal}
                onChange={(e) => {
                  setMessageVal(e.target.value);
                  if (messageError) validateMessage(e.target.value);
                }}
                onBlur={() => validateMessage(messageVal)}
                required
                aria-required="true"
                aria-invalid={!!messageError}
                aria-describedby={messageError ? "contact-message-error" : undefined}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                placeholder="Describe your requirements, villa area, or project scope..."
                className={`w-full p-4 rounded-lg border ${
                  messageError
                    ? "border-red-500 bg-red-50/20 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                    : "border-slate-200 bg-slate-50/40 focus:border-navy focus:bg-white focus:ring-2 focus:ring-navy/15"
                } text-sm text-slate-900 transition-all focus:outline-none resize-none placeholder:text-slate-400`}
              />
              {messageError && (
                <p id="contact-message-error" role="alert" className="text-[11px] text-red-600 mt-1 flex items-center gap-1 font-medium">
                  <HiOutlineExclamationCircle className="shrink-0 h-3.5 w-3.5" aria-hidden="true" />
                  <span>{messageError}</span>
                </p>
              )}
            </div>

            {/* Anti-Spam Security & Captcha */}
            <CaptchaWidget onVerify={handleCaptchaVerify} />

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={!canSubmit || status === "submitting"}
                className={`w-full py-3.5 px-6 rounded-lg bg-green hover:bg-green/90 text-white text-base font-bold shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  !canSubmit ? "!bg-slate-400 cursor-not-allowed" : ""
                }`}
              >
                {status === "submitting" ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="h-4 w-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    <span>Sending...</span>
                  </span>
                ) : !canSubmit ? (
                  `Please wait (${formattedRemainingTime})`
                ) : (
                  "Send"
                )}
              </button>
            </div>

            {/* Privacy Text */}
            <p className="text-[11px] text-slate-400 text-center leading-relaxed m-0 pt-1">
              By submitting, you agree to be contacted by phone or WhatsApp. We do not share your details.
            </p>

            {status === "error" && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-600 text-center font-medium">
                {errorMsg}{" "}
                <a href={`tel:${siteConfig.phone.primary}`} className="underline font-bold text-red-700">
                  Call {siteConfig.phone.primaryDisplay}
                </a>
              </div>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
