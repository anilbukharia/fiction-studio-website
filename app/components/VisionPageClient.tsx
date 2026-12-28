"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import {
  Target,
  Lightbulb,
  BarChart3,
  Film,
  Sparkles,
  Home,
  Code2,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { QuoteModal } from "./QuoteModal";
import { useSiteContent } from "../context/SiteContentContext";

const PILLAR_ICONS = {
  target: Target,
  lightbulb: Lightbulb,
  chart: BarChart3,
};

const JOURNEY_ICONS = {
  film: Film,
  sparkles: Sparkles,
  home: Home,
  code: Code2,
};

export function VisionPageClient() {
  const { content } = useSiteContent();
  const { vision, brand } = content;
  const [quoteOpen, setQuoteOpen] = useState(false);
  const journeyRef = useRef<HTMLElement>(null);
  const approachRef = useRef<HTMLElement>(null);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader onOpenQuote={() => setQuoteOpen(true)} activePage="vision" />

      <main className="flex-1">
        {/* Hero Banner */}
        <section className="relative overflow-hidden border-b border-[#EFEAF7]">
          <img
            src="/images/cta-mountains.jpg"
            alt=""
            className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(100deg, rgba(255,255,255,0.96) 0%, rgba(250,246,255,0.88) 40%, rgba(242,232,255,0.52) 68%, rgba(246,240,255,0.86) 100%)",
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-7 lg:px-10 py-12 sm:py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6">
                <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-[#5F5570] uppercase mb-3">
                  <span className="w-5 h-[2px] bg-[#7016D4] rounded-full" aria-hidden="true" />
                  {vision.eyebrow}
                </p>
                <h1 className="text-[36px] sm:text-[46px] lg:text-[54px] font-extrabold tracking-[-0.035em] text-[#15111E] leading-[1.04]">
                  {vision.headlinePrefix}{" "}
                  <span className="bg-gradient-to-r from-[#8E2BFF] via-[#7016D4] to-[#560EB0] bg-clip-text text-transparent">
                    {vision.headlineHighlight}
                  </span>
                </h1>
                <p className="mt-5 text-[14.5px] sm:text-[15.5px] text-[#3F374C] leading-[1.7] max-w-[530px] font-medium">
                  {vision.description}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      journeyRef.current?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="btn-purple text-white text-[13.5px] font-semibold px-6 py-3 rounded-full cursor-pointer"
                  >
                    Our Journey
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      approachRef.current?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="btn-outline text-[#1D162B] text-[13.5px] font-semibold px-6 py-3 rounded-full cursor-pointer"
                  >
                    My Approach
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 lg:col-start-8 space-y-4">
                {vision.pillars.map((pillar) => {
                  const Icon = PILLAR_ICONS[pillar.iconName] || Target;
                  return (
                    <div
                      key={pillar.title}
                      className="bg-white/95 backdrop-blur-md border border-[#ECE4F7] rounded-[22px] p-5 sm:p-6 shadow-[0_18px_42px_rgba(52,18,96,0.1)] flex items-start gap-4 transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <span className="w-12 h-12 rounded-full bg-[#F3E9FF] text-[#7016D4] flex items-center justify-center shrink-0">
                        <Icon size={22} strokeWidth={2} />
                      </span>
                      <div>
                        <h2 className="text-[17px] font-extrabold text-[#15111E] leading-snug">
                          {pillar.title}
                        </h2>
                        <p className="text-[13px] text-[#5C536B] leading-[1.55] mt-1">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Creative Journey Timeline */}
        <section
          ref={journeyRef}
          className="scroll-mt-24 max-w-[1240px] mx-auto px-5 sm:px-7 lg:px-10 py-14 lg:py-16"
        >
          <div className="max-w-xl mb-9">
            <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-[#7016D4] uppercase mb-2">
              <span className="w-5 h-[2px] bg-[#7016D4] rounded-full" aria-hidden="true" />
              Our Journey
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-[-0.03em] text-[#15111E] leading-tight">
              {vision.journeyHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {vision.journey.map((item) => {
              const Icon = JOURNEY_ICONS[item.iconName] || Film;
              return (
                <div
                  key={item.step}
                  className="bg-gradient-to-b from-[#FAF7FE] to-white border border-[#ECE4F7] rounded-[22px] p-6 card-shadow card-shadow-hover"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#9C3CFF] to-[#6511C4] text-white flex items-center justify-center shadow-[0_8px_18px_rgba(112,22,212,0.28)]">
                      <Icon size={20} strokeWidth={2} />
                    </span>
                    <span className="text-[26px] font-extrabold text-[#DFD1F4] leading-none">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-[16px] font-extrabold text-[#15111E]">
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-[#615870] leading-[1.6] mt-2">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Founder Note & Approach */}
        <section
          ref={approachRef}
          className="scroll-mt-24 max-w-[1240px] mx-auto px-5 sm:px-7 lg:px-10 pb-14 lg:pb-16"
        >
          <div className="rounded-[28px] bg-gradient-to-br from-[#F7F2FD] via-white to-[#F2E9FF] border border-[#EAE0F6] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative w-56 sm:w-64 aspect-[3/4] rounded-[26px] overflow-hidden bg-gradient-to-b from-[#EFE3FF] to-[#D8BBFF] shadow-[0_20px_50px_rgba(88,24,160,0.18)]">
                <img
                  src="/images/hero-portrait%20front%20facing.png"
                  alt={`${brand.founderName} — Founder, Fiction Studio`}
                  className="w-full h-full object-contain object-bottom"
                />
              </div>
            </div>
            <div className="lg:col-span-8">
              <p className="text-[11px] font-bold tracking-[0.16em] text-[#7016D4] uppercase mb-2">
                My Approach
              </p>
              <h2 className="text-[26px] sm:text-[34px] font-extrabold tracking-[-0.03em] text-[#15111E] leading-tight">
                {vision.approachTitle}
              </h2>
              <p className="mt-4 text-[14.5px] text-[#4C4458] leading-[1.78]">
                {vision.approachBody}
              </p>
              <p className="mt-5 font-[family-name:var(--font-signature)] text-[38px] text-[#6B14CC] leading-none">
                {brand.founderName}
              </p>
              <p className="text-[12px] font-semibold text-[#6E647D] mt-1">
                {brand.founderRole} · {brand.founderSubRole}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/services"
                  className="btn-purple text-white text-[13.5px] font-semibold px-6 py-3 rounded-full inline-flex items-center gap-1.5"
                >
                  Explore Services
                  <ArrowRight size={15} />
                </Link>
                <Link
                  href="/contact"
                  className="btn-outline text-[#1D162B] text-[13.5px] font-semibold px-6 py-3 rounded-full inline-flex items-center gap-1.5"
                >
                  Get in Touch
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </div>
  );
}
