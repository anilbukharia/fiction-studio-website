"use client";

import React from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { useSiteContent } from "../context/SiteContentContext";

interface CtaBannerProps {
  onOpenQuote: () => void;
}

export function CtaBanner({ onOpenQuote }: CtaBannerProps) {
  const { content } = useSiteContent();
  const { ctaBanner, brand } = content;
  const waHref = `https://wa.me/91${brand.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Hi Anil, I would like to discuss a project with Fiction Studio."
  )}`;

  return (
    <section
      id="contact"
      className="max-w-[1240px] mx-auto px-5 sm:px-7 lg:px-10 pt-4 pb-10 lg:pb-12"
    >
      {/* Desktop / Tablet Mountain Sunset Banner */}
      <div className="hidden md:block relative overflow-hidden rounded-[24px] min-h-[205px] shadow-[0_22px_50px_rgba(46,16,86,0.22)]">
        <img
          src={ctaBanner.backgroundImage || "/images/cta-mountains.jpg"}
          alt="Creator overlooking mountain sunset horizon"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(16,10,32,0.92) 0%, rgba(36,16,66,0.82) 45%, rgba(56,22,82,0.34) 78%, rgba(28,12,44,0.22) 100%)",
          }}
        />

        <div className="relative z-10 px-10 lg:px-12 py-10 flex flex-col justify-center max-w-[650px]">
          <h2 className="text-[32px] lg:text-[38px] font-extrabold text-white leading-[1.08] tracking-[-0.03em]">
            {ctaBanner.headlinePrefix}
            <br />
            <span className="text-[#C77BFF]">{ctaBanner.headlineHighlight}</span>{" "}
            {ctaBanner.headlineSuffix}
          </h2>
          <p className="text-[13.5px] text-white/85 mt-3 font-medium">
            {ctaBanner.subtitle}
          </p>

          <div className="flex items-center gap-3.5 mt-6">
            <button
              type="button"
              onClick={onOpenQuote}
              className="btn-purple text-white text-[13.5px] font-semibold px-6 py-3 rounded-full inline-flex items-center gap-1.5 cursor-pointer"
            >
              Get a Quote
              <ArrowUpRight size={15} />
            </button>
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/40 bg-white/10 backdrop-blur-md text-white text-[13.5px] font-semibold hover:bg-white/20 transition-colors"
            >
              <MessageCircle size={16} />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Mobile Rich Purple Centered Card */}
      <div className="md:hidden relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#6212BE] via-[#4D0B9C] to-[#34066E] px-6 py-9 text-center text-white shadow-[0_18px_40px_rgba(74,10,148,0.34)]">
        <div
          className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-[#A84FFF]/30 blur-2xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-[#8B2BFF]/25 blur-2xl pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10">
          <h2 className="text-[22px] font-extrabold leading-tight tracking-[-0.02em]">
            {ctaBanner.mobileHeadline}
          </h2>
          <p className="text-[14px] text-white/85 mt-2 font-medium">
            {ctaBanner.mobileSubtitle}
          </p>
          <button
            type="button"
            onClick={onOpenQuote}
            className="mt-6 bg-white text-[#1E1032] font-bold text-[14.5px] px-7 py-3 rounded-full inline-flex items-center gap-1.5 shadow-[0_10px_24px_rgba(16,4,36,0.28)] cursor-pointer hover:scale-105 transition-transform"
          >
            Get a Quote
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
