"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { HiOutlinePhone, HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import { ExpandableSearch } from "@/components/expandable-search";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/areas-we-serve", label: "Areas" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-all duration-200 ${
        scrolled ? "shadow-[0_2px_12px_rgba(0,0,0,0.08)]" : "border-b border-line"
      }`}
    >
      <div className="container-x flex items-center justify-between gap-4 py-3">
        {/* 1. Brand Logo (Routes to Home) */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0 group transition-transform active:scale-95" aria-label="Homzcare home">
          <Image
            src="/logo-icon.svg"
            alt="Homzcare Logo"
            width={42}
            height={42}
            className="h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
            priority
          />
          <span className="leading-tight">
            <span className="block text-[18px] font-extrabold tracking-wide text-navy uppercase font-sans">
              Homzcare
            </span>
            <span className="block text-[11px] font-medium text-ink-mute -mt-0.5 tracking-tight">
              Your home, our care.
            </span>
          </span>
        </Link>

        {/* 2. Main Navigation Links (Desktop) */}
        <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1.5 xl:gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="py-1.5 px-3 rounded-lg text-[15px] font-semibold text-ink/80 hover:text-navy hover:bg-soft active:scale-95 active:bg-navy/10 transition-all duration-150"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* 3. Action Cluster: Expandable Search + Phone Button + CTA Button */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          {/* Expandable Search Button (Icon that opens dropdown/overlay) */}
          <ExpandableSearch />

          {/* Outlined Phone Button */}
          <a
            href={`tel:${siteConfig.phone.primary}`}
            className="btn btn-outline !py-2.5 !px-3.5 text-xs lg:text-sm font-semibold"
            aria-label="Call Homzcare"
          >
            <HiOutlinePhone className="text-base" /> {siteConfig.phone.primaryDisplay}
          </a>

          {/* Green CTA Button */}
          <Link href="/contact" className="btn btn-primary !py-2.5 !px-4 text-xs lg:text-sm font-semibold shadow-xs">
            Get a Free Quote
          </Link>
        </div>

        {/* Mobile Controls (Search + Hamburger menu) */}
        <div className="flex items-center gap-2 sm:hidden">
          <ExpandableSearch />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line text-navy hover:bg-soft active:scale-95 transition-all"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <HiOutlineX className="h-5 w-5" /> : <HiOutlineMenuAlt3 className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {open && (
        <div className="sm:hidden border-t border-line bg-white shadow-xl animate-in fade-in slide-in-from-top-1">
          <div className="container-x py-4 flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="py-2.5 px-3 rounded-xl text-[15px] font-semibold text-ink hover:text-navy hover:bg-soft active:scale-98 active:bg-navy/10 transition-all"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-2 pt-2 border-t border-line/60">
              <a
                href={`tel:${siteConfig.phone.primary}`}
                className="btn btn-outline w-full justify-center text-sm font-semibold"
              >
                <HiOutlinePhone className="text-base" /> {siteConfig.phone.primaryDisplay}
              </a>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="btn btn-primary w-full justify-center text-sm font-semibold"
              >
                Get a Free Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
