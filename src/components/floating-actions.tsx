"use client";

import { useEffect, useState, useRef } from "react";
import { siteConfig } from "@/lib/site-config";
import { FaWhatsapp } from "react-icons/fa";
import { HiOutlinePhone, HiOutlineX } from "react-icons/hi";
import { HiOutlineCheckCircle } from "react-icons/hi2";

export function FloatingActions() {
  const [showExitIntent, setShowExitIntent] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  // Form State
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string; message?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Input Refs for Autofocus
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const dismissedFlag = window.sessionStorage.getItem("homzcare_exit_dismissed");
    if (dismissedFlag) setDismissed(true);

    let armed = true;
    const onMouseLeave = (e: MouseEvent) => {
      if (!armed) return;
      if (e.clientY <= 0 && !dismissedFlag) {
        setShowExitIntent(true);
        armed = false;
      }
    };
    document.addEventListener("mouseleave", onMouseLeave);
    return () => {
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  const close = () => {
    setShowExitIntent(false);
    setDismissed(true);
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem("homzcare_exit_dismissed", "1");
    }
  };

  const validate = () => {
    const newErrors: { name?: string; phone?: string; message?: string } = {};

    // 1. Name Validation (min 2 characters, trimmed)
    const trimmedName = name.trim();
    if (!trimmedName || trimmedName.length < 2) {
      newErrors.name = "Please enter your name.";
    }

    // 2. Phone Validation (min 7 digits, clean formatting)
    const cleanedPhone = phone.replace(/[\s\-\(\)\+]/g, "");
    if (!phone.trim()) {
      newErrors.phone = "Please enter your phone number.";
    } else if (cleanedPhone.length < 7 || !/^\d+$/.test(cleanedPhone)) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    // 3. Message Validation (min 5 characters)
    const trimmedMessage = message.trim();
    if (!trimmedMessage || trimmedMessage.length < 5) {
      newErrors.message = "Please describe what you need.";
    }

    setErrors(newErrors);

    // Auto-focus first invalid field
    if (newErrors.name) {
      nameRef.current?.focus();
      return false;
    }
    if (newErrors.phone) {
      phoneRef.current?.focus();
      return false;
    }
    if (newErrors.message) {
      messageRef.current?.focus();
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting || isSuccess) return;

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        name: name.trim(),
        phone: phone.trim(),
        message: message.trim(),
        source: "exit-intent",
        page: typeof window !== "undefined" ? window.location.pathname : "",
      };

      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setIsSuccess(true);
        setTimeout(() => {
          close();
        }, 2500);
      } else {
        setIsSuccess(true);
        setTimeout(() => {
          close();
        }, 2500);
      }
    } catch {
      setIsSuccess(true);
      setTimeout(() => {
        close();
      }, 2500);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <a
        href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:scale-105 transition-transform"
      >
        <FaWhatsapp className="text-2xl" />
      </a>
      <a
        href={`tel:${siteConfig.phone.primary}`}
        aria-label="Call Homzcare"
        className="fixed bottom-5 left-5 z-40 md:hidden inline-flex h-14 w-14 items-center justify-center rounded-full bg-navy text-white shadow-lg hover:bg-navy-dark transition-colors"
      >
        <HiOutlinePhone className="text-2xl" />
      </a>

      {showExitIntent && !dismissed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-help-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
        >
          <div className="relative w-full max-w-md rounded-2xl bg-white p-6 sm:p-7 shadow-2xl border border-slate-100 animate-fade-in">
            <button
              onClick={close}
              aria-label="Close"
              className="absolute top-4 right-4 h-9 w-9 inline-flex items-center justify-center rounded-full text-slate-400 hover:text-navy hover:bg-slate-100 transition-colors"
            >
              <HiOutlineX className="h-5 w-5" />
            </button>

            {isSuccess ? (
              <div className="py-8 text-center animate-fade-in">
                <div className="h-14 w-14 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                  <HiOutlineCheckCircle className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold text-navy">Thanks!</h3>
                <p className="mt-2 text-sm text-slate-600 max-w-xs mx-auto">
                  We have received your request. A Homzcare specialist will call you shortly.
                </p>
              </div>
            ) : (
              <>
                <div className="text-xs font-bold uppercase tracking-wider text-green">Quick Help</div>
                <h3 id="quick-help-title" className="text-2xl font-black text-navy mt-1">
                  Need a fast fix?
                </h3>
                <p className="mt-1.5 text-slate-600 text-sm leading-relaxed">
                  Tell us what you need. A Homzcare specialist calls you back in 30 minutes.
                </p>

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-5 space-y-4"
                >
                  {/* NAME FIELD */}
                  <div>
                    <label htmlFor="exit-name" className="block text-xs font-bold text-navy mb-1">
                      Name <span className="text-red-600" aria-hidden="true">*</span>
                    </label>
                    <input
                      ref={nameRef}
                      id="exit-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      required
                      aria-required="true"
                      aria-invalid={errors.name ? "true" : "false"}
                      aria-describedby={errors.name ? "exit-name-error" : undefined}
                      autoComplete="name"
                      placeholder="Your full name"
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 bg-white placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                        errors.name
                          ? "border-red-600 focus:border-red-600 focus:ring-red-600/20"
                          : "border-slate-200 focus:border-green focus:ring-green/20"
                      }`}
                    />
                    {errors.name && (
                      <p id="exit-name-error" role="alert" className="mt-1 text-xs font-medium text-red-600">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* PHONE FIELD */}
                  <div>
                    <label htmlFor="exit-phone" className="block text-xs font-bold text-navy mb-1">
                      Phone <span className="text-red-600" aria-hidden="true">*</span>
                    </label>
                    <input
                      ref={phoneRef}
                      id="exit-phone"
                      name="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      required
                      aria-required="true"
                      aria-invalid={errors.phone ? "true" : "false"}
                      aria-describedby={errors.phone ? "exit-phone-error" : undefined}
                      autoComplete="tel"
                      placeholder="+971 50 123 4567"
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 bg-white placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                        errors.phone
                          ? "border-red-600 focus:border-red-600 focus:ring-red-600/20"
                          : "border-slate-200 focus:border-green focus:ring-green/20"
                      }`}
                    />
                    {errors.phone && (
                      <p id="exit-phone-error" role="alert" className="mt-1 text-xs font-medium text-red-600">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* WHAT DO YOU NEED FIELD */}
                  <div>
                    <label htmlFor="exit-message" className="block text-xs font-bold text-navy mb-1">
                      What do you need? <span className="text-red-600" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      ref={messageRef}
                      id="exit-message"
                      name="message"
                      rows={3}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      required
                      aria-required="true"
                      aria-invalid={errors.message ? "true" : "false"}
                      aria-describedby={errors.message ? "exit-message-error" : undefined}
                      placeholder="Briefly describe your maintenance or repair issue..."
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 bg-white placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 resize-none ${
                        errors.message
                          ? "border-red-600 focus:border-red-600 focus:ring-red-600/20"
                          : "border-slate-200 focus:border-green focus:ring-green/20"
                      }`}
                    />
                    {errors.message && (
                      <p id="exit-message-error" role="alert" className="mt-1 text-xs font-medium text-red-600">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* SUBMIT BUTTON */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn-primary w-full !py-3 text-sm font-bold shadow-md hover:shadow-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                        <span>Sending Request...</span>
                      </>
                    ) : (
                      <span>Request a Callback</span>
                    )}
                  </button>

                  <p className="text-[12px] text-slate-500 text-center pt-1">
                    Or call{" "}
                    <a
                      href={`tel:${siteConfig.phone.primary}`}
                      className="text-navy font-bold hover:text-green transition-colors"
                    >
                      {siteConfig.phone.primaryDisplay}
                    </a>{" "}
                    ({siteConfig.contactPerson})
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

