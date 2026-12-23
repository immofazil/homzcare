"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site-config";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import { ExpandableSearch } from "@/components/expandable-search";

const leftNavItems = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/areas-we-serve", label: "Areas" },
  { href: "/about", label: "About" },
];

const rightNavItems = [
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const allNavItems = [...leftNavItems, ...rightNavItems];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 overflow-visible ${
        scrolled
          ? "bg-[#10254D] shadow-[0_6px_24px_rgba(7,21,43,0.28)]"
          : "bg-[#10254D]/95 backdrop-blur-md"
      }`}
    >
      {/* Desktop Notched Center-Logo Header */}
      <div className="hidden lg:block relative">
        <div className="container-x relative h-[68px] grid grid-cols-[1fr_auto_1fr] items-center gap-6">
          {/* Left Navigation Links */}
          <nav aria-label="Primary Navigation Left" className="flex items-center gap-1 xl:gap-2">
            {leftNavItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-link-underline py-2 px-3 text-[14px] xl:text-[15px] font-semibold transition-colors whitespace-nowrap ${
                    active ? "text-[#4ADE80]" : "text-white/90 hover:text-white"
                  }`}
                  data-active={active ? "true" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Center Angled Trapezoid Brand Notch */}
          <div className="relative h-[68px] flex items-start justify-center px-2">
            <Link
              href="/"
              aria-label="Homzcare home"
              className="relative h-[83px] px-14 xl:px-16 bg-white flex items-center justify-center gap-2.5 group shadow-[0_12px_28px_-10px_rgba(7,21,43,0.35)] transition-transform active:scale-[0.98]"
              style={{
                clipPath: "polygon(0 0, 100% 0, calc(100% - 42px) 100%, 42px 100%)",
              }}
            >
              <Image
                src="/logo-icon.svg"
                alt="Homzcare Logo"
                width={40}
                height={40}
                className="h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                priority
              />
              <span className="leading-tight">
                <span className="block text-[18px] font-extrabold tracking-wide text-navy uppercase font-montserrat">
                  Homzcare
                </span>
              </span>
            </Link>
          </div>

          {/* Right Navigation Links + Search + Green CTA */}
          <div className="flex items-center justify-end gap-2 xl:gap-3">
            <nav aria-label="Primary Navigation Right" className="flex items-center gap-1 xl:gap-2">
              {rightNavItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`py-2 px-3 text-[14px] xl:text-[15px] font-semibold transition-colors whitespace-nowrap ${
                      active ? "text-[#4ADE80]" : "text-white/90 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <ExpandableSearch tone="dark" />

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-green hover:bg-green-dark text-white text-xs xl:text-sm font-bold px-5 py-2.5 transition-colors whitespace-nowrap shadow-xs"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Header (< lg) */}
      <div className="lg:hidden container-x h-[64px] flex items-center justify-between gap-3">
        <Link
          href="/"
          aria-label="Homzcare home"
          className="relative h-[64px] -ml-5 pl-5 pr-10 bg-white flex items-center gap-2 shrink-0"
          style={{
            clipPath: "polygon(0 0, 100% 0, calc(100% - 26px) 100%, 0 100%)",
          }}
        >
          <Image
            src="/logo-icon.svg"
            alt="Homzcare Logo"
            width={36}
            height={36}
            className="h-8 w-auto object-contain"
            priority
          />
          <span className="leading-tight">
            <span className="block text-[16px] font-extrabold tracking-wide text-navy uppercase font-montserrat">
              Homzcare
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <ExpandableSearch tone="dark" />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white hover:bg-white/10 active:scale-95 transition-all"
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
        <div className="lg:hidden border-t border-white/15 bg-[#10254D] shadow-xl modal-enter">
          <div className="container-x py-4 flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              {allNavItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`py-2.5 px-3 rounded-lg text-[15px] font-semibold transition-colors ${
                      active
                        ? "bg-white/10 text-[#4ADE80]"
                        : "text-white/90 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="flex flex-col gap-2 pt-3 border-t border-white/15">
              <a
                href={`tel:${siteConfig.phone.primary}`}
                className="btn w-full justify-center text-sm font-semibold border border-white/25 text-white hover:bg-white/10 tabular-nums"
              >
                {siteConfig.phone.primaryDisplay}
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
