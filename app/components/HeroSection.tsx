"use client";

import React from "react";
import Link from "next/link";
import { Play, ChevronRight } from "lucide-react";
import { useSiteContent } from "../context/SiteContentContext";

interface HeroSectionProps {
  onOpenQuote: () => void;
}

export function HeroSection({ onOpenQuote: _onOpenQuote }: HeroSectionProps) {
  const { content } = useSiteContent();
  const { homeHero, brand } = content;

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-white hero-ambient pt-6 pb-8 sm:pt-7 sm:pb-10 lg:pt-8 lg:pb-6"
    >
      {/* Top-Right Subtle Purple Gradient Wave */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 260"
        fill="none"
        className="pointer-events-none select-none absolute -top-6 -right-8 w-[260px] sm:w-[380px] lg:w-[460px] h-auto -z-10"
      >
        <defs>
          <linearGradient id="heroWaveTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E6D2FF" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#C796FF" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#A95EFF" stopOpacity="0.22" />
          </linearGradient>
          <linearGradient id="heroWaveTopInner" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F1E6FF" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#BD82FF" stopOpacity="0.26" />
          </linearGradient>
        </defs>
        <path
          d="M120 0C155 48 190 92 248 96C310 100 355 58 420 34V0H120Z"
          fill="url(#heroWaveTop)"
        />
        <path
          d="M210 0C245 55 288 122 355 118C388 116 408 102 420 90V0H210Z"
          fill="url(#heroWaveTopInner)"
        />
      </svg>

      {/* Subtle Soft Bottom Lavender Wave sweeping behind portrait & CTAs */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 280"
        preserveAspectRatio="none"
        fill="none"
        className="pointer-events-none select-none absolute inset-x-0 bottom-0 w-full h-[180px] sm:h-[210px] lg:h-[190px] -z-10"
      >
        <defs>
          <linearGradient id="heroWaveBottom" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EFE5FF" stopOpacity="0.68" />
            <stop offset="50%" stopColor="#E3D0FF" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#F4ECFF" stopOpacity="0.72" />
          </linearGradient>
        </defs>
        <path
          d="M0 110C180 40 360 150 580 118C810 84 960 22 1200 72C1320 96 1390 120 1440 104V280H0V110Z"
          fill="url(#heroWaveBottom)"
        />
      </svg>

      <div className="max-w-[1240px] mx-auto px-5 sm:px-7 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-4 sm:gap-6 lg:gap-4">
          {/* Left Copy Column */}
          <div className="lg:col-span-5 relative z-10 flex flex-col">
            <p className="text-[11px] sm:text-[12px] font-semibold tracking-[0.14em] text-[#4C4458] uppercase flex items-center gap-2.5">
              <span>{homeHero.eyebrowLeft}</span>
              <span className="h-3 w-px bg-[#C7BDD4]" aria-hidden="true" />
              <span>{homeHero.eyebrowRight}</span>
            </p>

            <h1 className="mt-4 lg:mt-5 text-[44px] sm:text-[56px] lg:text-[66px] font-extrabold leading-[1.03] tracking-[-0.04em] text-[#15111E]">
              {homeHero.line1}
              <br />
              {homeHero.line2}
              <br />
              {homeHero.line3Prefix}{" "}
              <span className="relative inline-block bg-gradient-to-r from-[#8E2BFF] via-[#6F14D4] to-[#570EB3] bg-clip-text text-transparent">
                {homeHero.line3Highlight}
                <svg
                  className="absolute -bottom-1 -left-1 w-[108%] h-3 text-[#9D3BFF]/65 pointer-events-none"
                  viewBox="0 0 180 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 10.5C45 4 115 2.5 177 7.5"
                    stroke="currentColor"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <br />
              <span className="relative inline-block">
                {homeHero.line4}
                <svg
                  className="absolute -bottom-2 -left-1 w-[105%] h-4 text-[#8E2BFF]/55 pointer-events-none"
                  viewBox="0 0 210 18"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 13C56 4.5 130 3 206 10.5"
                    stroke="currentColor"
                    strokeWidth="4.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M14 15.5C68 9.5 136 8.5 190 12.5"
                    stroke="#B26BFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity="0.55"
                  />
                </svg>
              </span>
            </h1>

            {/* Subtitle list */}
            <div className="mt-5 sm:mt-6 lg:mt-8 text-[13px] sm:text-[13.5px] font-medium text-[#463F52] leading-[1.6]">
              <p>{homeHero.servicesLine1}</p>
              <p className="mt-0.5">{homeHero.servicesLine2}</p>
            </div>

            {/* Desktop CTA buttons */}
            <div className="hidden lg:flex items-center gap-3.5 mt-7">
              <Link
                href="/portfolio"
                className="btn-purple inline-flex items-center gap-2.5 text-white text-[14px] font-semibold px-6 py-3.5 rounded-full"
              >
                <span className="w-5 h-5 rounded-full border border-white/80 flex items-center justify-center">
                  <Play size={10} fill="currentColor" className="ml-0.5" />
                </span>
                {homeHero.primaryCta}
                <ChevronRight size={16} strokeWidth={2.5} />
              </Link>
              <Link
                href="/services"
                className="btn-outline inline-flex items-center justify-center text-[#1B1626] text-[14px] font-semibold px-6 py-3.5 rounded-full"
              >
                {homeHero.secondaryCta}
              </Link>
            </div>

            <div
              className="hidden lg:block absolute -left-16 bottom-6 w-48 h-24 rounded-full bg-[#B56BFF]/10 blur-3xl -z-10 pointer-events-none"
              aria-hidden="true"
            />
          </div>

          {/* Right Portrait & Collage Composition */}
          <div className="lg:col-span-7 relative mt-2 lg:mt-0">
            <div className="relative h-[345px] sm:h-[430px] lg:h-[490px] w-full max-w-[700px] mx-auto lg:ml-auto lg:mr-0">
              {/* Soft Organic Purple Aura Shapes Behind Portrait & Collage */}
              <div
                className="absolute right-[2%] top-[6%] w-[82%] h-[86%] rounded-[46%_54%_40%_60%/52%_44%_56%_48%] bg-gradient-to-tr from-[#E9D5FF] via-[#CFA2FF]/65 to-[#F7F0FF] pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute right-[6%] bottom-[8%] w-[64%] h-[58%] rounded-full bg-[#9E3CFF]/22 blur-3xl pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute left-[4%] bottom-[12%] w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-tr from-[#C79BFF]/32 to-transparent blur-2xl pointer-events-none"
                aria-hidden="true"
              />

              {/* Tilted Collage Tiles matching reference cascade */}
              <Link
                href="/portfolio"
                aria-label="Featured VFX work: The Last Warrior"
                className="absolute right-[13%] sm:right-[15%] top-[1%] sm:top-[2%] w-[41%] sm:w-[37%] aspect-[16/10] rounded-[16px] sm:rounded-2xl overflow-hidden border-[3.5px] border-white shadow-[0_14px_32px_rgba(68,18,128,0.22)] -rotate-[6deg] transition-transform duration-300 hover:scale-105 hover:-rotate-[2deg] z-10"
              >
                <img
                  src="/images/vfx-warrior.jpg"
                  alt="The Last Warrior VFX Film"
                  className="w-full h-full object-cover object-top"
                />
              </Link>

              <Link
                href="/portfolio"
                aria-label="Featured Home Design: Modern Home"
                className="absolute right-[0%] top-[18%] sm:top-[19%] w-[42%] sm:w-[36%] aspect-[16/10] rounded-[16px] sm:rounded-2xl overflow-hidden border-[3.5px] border-white shadow-[0_16px_34px_rgba(68,18,128,0.22)] rotate-[5deg] transition-transform duration-300 hover:scale-105 hover:rotate-[1deg] z-20"
              >
                <img
                  src="/images/home-design.jpg"
                  alt="Modern Home 3D Design"
                  className="w-full h-full object-cover"
                />
              </Link>

              <Link
                href="/portfolio"
                aria-label="Featured Video Editing: Tu Mori Duniya"
                className="absolute right-[15%] sm:right-[16%] top-[43%] sm:top-[42%] w-[38%] sm:w-[34%] aspect-[16/10] rounded-[16px] sm:rounded-2xl overflow-hidden border-[3.5px] border-white shadow-[0_14px_32px_rgba(68,18,128,0.2)] -rotate-[4deg] transition-transform duration-300 hover:scale-105 hover:rotate-0 z-10"
              >
                <img
                  src="/images/video-wedding.jpg"
                  alt="Tu Mori Duniya Wedding Video"
                  className="w-full h-full object-cover object-center"
                />
              </Link>

              <Link
                href="/portfolio"
                aria-label="Featured AI Video: Beyond Earth"
                className="absolute right-[1%] bottom-[13%] sm:bottom-[14%] w-[40%] sm:w-[34%] aspect-[16/10] rounded-[16px] sm:rounded-2xl overflow-hidden border-[3.5px] border-white shadow-[0_16px_34px_rgba(68,18,128,0.26)] rotate-[2deg] transition-transform duration-300 hover:scale-105 hover:rotate-0 z-20"
              >
                <img
                  src="/images/ai-astronaut.jpg"
                  alt="Beyond Earth AI Cinematic Short"
                  className="w-full h-full object-cover"
                />
              </Link>

              {/* Main Portrait Cutout */}
              <div className="absolute left-[-6%] sm:left-[-1%] lg:left-[1%] bottom-0 w-[68%] sm:w-[60%] lg:w-[62%] h-[94%] sm:h-[98%] lg:h-[100%] z-20 pointer-events-none">
                <img
                  src={homeHero.portraitImage || "/images/hero-portrait.png?v=2"}
                  alt={`${brand.founderName} — ${brand.founderRole}`}
                  className="w-full h-full object-contain object-bottom portrait-mask select-none drop-shadow-[0_18px_28px_rgba(32,12,56,0.16)]"
                />
              </div>

              {/* Smooth Bottom Fade Matching Soft Lavender Wave */}
              <div
                className="absolute inset-x-0 bottom-0 h-14 sm:h-16 bg-gradient-to-t from-[#F2EAFF]/90 via-[#F5EEFF]/45 to-transparent lg:from-white lg:via-white/75 z-30 pointer-events-none"
                aria-hidden="true"
              />

              {/* Signature Overlay */}
              <div className="absolute right-[1%] sm:right-[3%] lg:right-[4%] bottom-[2%] sm:bottom-[4%] z-40 text-right pointer-events-none">
                <div className="relative inline-block px-3.5 py-1.5 sm:px-5 sm:py-2.5">
                  <div
                    className="absolute -inset-2 rounded-3xl bg-[#190B2E]/62 blur-md -z-10"
                    aria-hidden="true"
                  />
                  <p className="font-[family-name:var(--font-signature)] text-[32px] sm:text-[40px] lg:text-[46px] leading-[0.86] text-white tracking-wide drop-shadow-[0_3px_12px_rgba(0,0,0,0.65)]">
                    {brand.founderName}
                  </p>
                  <div className="h-[2px] w-28 sm:w-36 ml-auto mt-1 rounded-full bg-gradient-to-r from-transparent via-[#CFA0FF] to-[#9E3CFF]" />
                  <p className="mt-1.5 text-[10px] sm:text-[11px] font-semibold text-white/95 leading-snug drop-shadow-[0_1px_6px_rgba(0,0,0,0.7)]">
                    Founder of Fiction Studio
                  </p>
                </div>
              </div>
            </div>

            {/* Mobile Stacked CTA Buttons */}
            <div className="flex lg:hidden flex-col gap-3 mt-4 sm:mt-5 relative z-40">
              <Link
                href="/portfolio"
                className="btn-purple w-full inline-flex items-center justify-center gap-2.5 text-white text-[14.5px] font-semibold px-6 py-3.5 rounded-full"
              >
                <span className="w-5 h-5 rounded-full border border-white/85 flex items-center justify-center">
                  <Play size={10} fill="currentColor" className="ml-0.5" />
                </span>
                {homeHero.primaryCta}
              </Link>
              <Link
                href="/services"
                className="w-full inline-flex items-center justify-center bg-white border border-[#9E75E3]/55 shadow-[0_6px_18px_rgba(112,22,212,0.08)] hover:border-[#7016D4] hover:text-[#6B14CC] text-[#1B1626] text-[14.5px] font-semibold px-6 py-3.5 rounded-full transition-colors"
              >
                {homeHero.secondaryCta}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
