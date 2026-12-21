"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { id: "overview", label: "Overview" },
  { id: "included", label: "Included" },
  { id: "use-cases", label: "Use cases" },
  { id: "process", label: "Process" },
  { id: "compliance", label: "Compliance" },
  { id: "faqs", label: "FAQs" },
  { id: "contact", label: "Contact" },
];

export function ServiceInPageNav({ accent = "#0284C7" }: { accent?: string }) {
  const [activeSection, setActiveSection] = useState<string>("overview");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_LINKS[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      const navOffset = 110;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setActiveSection(id);
    }
  };

  return (
    <nav
      aria-label="Service In-Page Navigation"
      className="sticky top-[64px] sm:top-[72px] z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs"
    >
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between overflow-x-auto scrollbar-none py-3 -mx-4 px-4 sm:mx-0 sm:px-0">
          <ul className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id} className="flex items-center">
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => scrollToSection(e, link.id)}
                    className={`relative px-3 py-1.5 rounded-md text-xs sm:text-sm font-heading font-semibold transition-all duration-200 ${
                      isActive
                        ? "text-navy bg-slate-100/90 shadow-2xs font-bold"
                        : "text-slate-600 hover:text-navy hover:bg-slate-50"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span
                        className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full"
                        style={{ backgroundColor: accent }}
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:flex items-center gap-3 shrink-0 pl-4 border-l border-slate-200">
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, "contact")}
              className="text-xs font-bold font-heading uppercase tracking-wider px-4 py-1.5 rounded-md text-white transition-opacity hover:opacity-90 shadow-2xs"
              style={{ backgroundColor: accent }}
            >
              Get Free Quote
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default ServiceInPageNav;
