"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "./Logo";

export type ActivePageKey =
  | "home"
  | "services"
  | "portfolio"
  | "web-app"
  | "source-code"
  | "vision"
  | "contact";

interface SiteHeaderProps {
  onOpenQuote: (defaultService?: string) => void;
  activePage?: ActivePageKey;
}

const NAV_ITEMS: { key: ActivePageKey; label: string; href: string }[] = [
  { key: "home", label: "Home", href: "/" },
  { key: "services", label: "Services", href: "/services" },
  { key: "portfolio", label: "Portfolio", href: "/portfolio" },
  { key: "web-app", label: "Web & App", href: "/web-app" },
  { key: "source-code", label: "Buy", href: "/buy" },
  { key: "vision", label: "Vision", href: "/vision" },
  { key: "contact", label: "Contact", href: "/contact" },
];

export function SiteHeader({ onOpenQuote, activePage = "home" }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl border-b border-[#EDE7F5] shadow-[0_6px_28px_rgba(32,12,56,0.06)]"
          : "bg-white/85 backdrop-blur-md border-b border-[#F3EFF8]"
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-7 lg:px-10 h-[72px] lg:h-[78px] flex items-center justify-between gap-4">
        <Logo />

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.key;
            return (
              <Link
                key={item.key}
                href={item.href}
                className={`text-[13px] font-semibold rounded-full transition-colors whitespace-nowrap ${
                  isActive
                    ? "btn-purple text-white px-4 py-2"
                    : "text-[#2B2438] hover:text-[#7016D4] px-3 py-2"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="hidden lg:inline-flex items-center gap-1.5 btn-purple text-white text-[13.5px] font-semibold px-5 py-2.5 rounded-full cursor-pointer whitespace-nowrap"
          >
            Get a Quote
            <ArrowUpRight size={15} strokeWidth={2.4} />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl text-[#15111E] hover:bg-[#F5EFFC] transition-colors cursor-pointer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#F0EAF7] shadow-[0_18px_40px_rgba(32,12,56,0.12)] px-5 py-4 space-y-1.5 animate-modal-in">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.key;
            return (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block w-full px-4 py-2.5 rounded-xl font-semibold text-[14px] ${
                  isActive
                    ? "bg-[#7016D4] text-white"
                    : "text-[#1D1729] hover:bg-[#F7F3FC]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenQuote();
              }}
              className="w-full btn-purple text-white text-[14px] font-semibold px-5 py-3 rounded-full inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              Get a Quote
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
