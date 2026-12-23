"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const SELECTOR = ".reveal, .reveal-left, .reveal-right, .reveal-scale";

function getStartTransform(el: Element): string {
  if (el.classList.contains("reveal-left")) return "translate3d(-24px, 0, 0)";
  if (el.classList.contains("reveal-right")) return "translate3d(24px, 0, 0)";
  if (el.classList.contains("reveal-scale")) return "translate3d(0, 14px, 0) scale(0.96)";
  return "translate3d(0, 20px, 0)";
}

function getStaggerDelay(el: Element): number {
  const match = el.className && typeof el.className === "string"
    ? el.className.match(/\bdelay-(\d+)\b/)
    : null;
  return match ? Number(match[1]) : 0;
}

export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof Element.prototype.animate !== "function" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const handled = new WeakSet<Element>();
    const observed = new WeakSet<Element>();

    const animateIn = (el: Element) => {
      if (handled.has(el)) return;
      handled.add(el);

      const delay = getStaggerDelay(el);
      const startTransform = getStartTransform(el);

      try {
        el.animate(
          [
            { opacity: 0, transform: startTransform },
            { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
          ],
          {
            duration: 620,
            delay,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "backwards",
          }
        );
      } catch {
        // Fallback silently: element remains visible at opacity 1
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateIn(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.01,
        rootMargin: "0px 0px -12px 0px",
      }
    );

    const scan = () => {
      const vh = window.innerHeight || 900;
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if (handled.has(el) || observed.has(el)) return;
        const rect = el.getBoundingClientRect();

        if (rect.bottom <= 0) {
          // Already scrolled past — skip animation so it stays crisp and visible
          handled.add(el);
          return;
        }

        if (rect.top < vh * 0.98) {
          // Currently in viewport on mount/navigation — animate smoothly without touching className
          animateIn(el);
          return;
        }

        observed.add(el);
        observer.observe(el);
      });
    };

    scan();

    const mutationObserver = new MutationObserver(() => {
      scan();
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [pathname]);

  return null;
}

export default RevealObserver;
