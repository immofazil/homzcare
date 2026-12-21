"use client";

import React, { useState } from "react";

export function NewsletterStrip() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();

    if (!cleanEmail) {
      setErrorMessage("Please enter your email address.");
      setStatus("error");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      setErrorMessage("Please enter a valid email address.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    // Simulate reliable subscription submission with client-side feedback
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 600);
  };

  return (
    <section aria-labelledby="newsletter-heading" className="w-full mt-16 sm:mt-20 md:mt-24">
      <div className="bg-white rounded-3xl border border-line/90 shadow-sm p-6 sm:p-10 lg:p-12 relative overflow-hidden">
        
        {/* Subtle decorative brand accent in corner */}
        <div
          className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-navy/5 pointer-events-none blur-2xl"
          aria-hidden="true"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-6">
            <h2
              id="newsletter-heading"
              className="text-2xl sm:text-3xl font-bold text-navy font-heading tracking-tight mb-2"
            >
              Get practical home maintenance tips
            </h2>
            <p className="text-sm sm:text-base text-slate-500 font-sans leading-relaxed">
              Monthly Dubai maintenance updates. No spam.
            </p>
          </div>

          {/* Right: Email Field + Subscribe Button */}
          <div className="lg:col-span-6">
            {status === "success" ? (
              <div
                role="status"
                aria-live="polite"
                className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 animate-fade-in"
              >
                <div className="text-xs sm:text-sm font-sans leading-snug">
                  <strong className="font-heading font-bold text-navy block text-sm">
                    You&apos;re on the list!
                  </strong>
                  Thank you for subscribing. You will receive practical Dubai maintenance tips directly in your inbox.
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-2">
                <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-2">
                  <div className="relative flex-1">
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address for monthly maintenance tips
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (status === "error") {
                          setStatus("idle");
                          setErrorMessage("");
                        }
                      }}
                      placeholder="Enter your email address"
                      disabled={status === "submitting"}
                      aria-invalid={status === "error"}
                      aria-describedby={status === "error" ? "newsletter-error" : undefined}
                      className={`w-full h-12 px-4 rounded-xl border font-sans text-sm text-navy placeholder:text-slate-400 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-navy/20 transition-all ${
                        status === "error"
                          ? "border-red-500 focus:border-red-500"
                          : "border-line focus:border-navy"
                      }`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="h-12 px-7 rounded-xl bg-green hover:bg-green-dark text-white font-heading font-bold text-sm tracking-wide shadow-md hover:shadow-lg transition-all active:scale-[0.98] cursor-pointer inline-flex items-center justify-center shrink-0"
                  >
                    {status === "submitting" ? (
                      <span className="inline-flex items-center gap-2">
                        <span className="h-4 w-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                        <span>Subscribing...</span>
                      </span>
                    ) : (
                      "Subscribe"
                    )}
                  </button>
                </div>

                {status === "error" && errorMessage && (
                  <p
                    id="newsletter-error"
                    role="alert"
                    className="text-xs text-red-600 font-medium pt-1 font-sans"
                  >
                    {errorMessage}
                  </p>
                )}

                <p className="text-[11px] text-slate-400 font-sans mt-1">
                  We respect your privacy and never sell or share your email address.
                </p>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
