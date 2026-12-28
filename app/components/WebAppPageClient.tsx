"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Boxes,
  Plane,
  Monitor,
  Calculator,
  HeartPulse,
  Smartphone,
  Sparkles,
  Check,
} from "lucide-react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { QuoteModal } from "./QuoteModal";
import { useSiteContent } from "../context/SiteContentContext";
import { safeHref } from "@/lib/safeUrl";

type SolutionFilter = "All" | "Websites" | "Applications";

const SOLUTION_ICONS = {
  boxes: Boxes,
  plane: Plane,
  monitor: Monitor,
  calculator: Calculator,
  heart: HeartPulse,
  smartphone: Smartphone,
};

export function WebAppPageClient() {
  const { content } = useSiteContent();
  const SOLUTIONS = content.digitalSolutions;
  const [activeFilter, setActiveFilter] = useState<SolutionFilter>("All");
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteService, setQuoteService] = useState<string | undefined>(undefined);

  const handleOpenQuote = (service?: string) => {
    setQuoteService(service);
    setQuoteOpen(true);
  };

  const filteredSolutions =
    activeFilter === "All"
      ? SOLUTIONS
      : SOLUTIONS.filter((item) => item.kind === activeFilter);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader onOpenQuote={handleOpenQuote} activePage="web-app" />

      <main className="flex-1">
        {/* Hero Banner (Matches top-right panel of reference) */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#FAF7FE] via-white to-[#F2E8FF] border-b border-[#EFEAF7]">
          {/* Right stylized laptop + mobile visual mockup */}
          <div
            className="hidden md:flex items-center justify-end gap-3 absolute right-6 lg:right-12 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          >
            <div className="w-[240px] lg:w-[290px] aspect-[16/10] rounded-2xl bg-[#160D2A] border-[6px] border-[#261844] shadow-[0_24px_55px_rgba(68,18,128,0.28)] overflow-hidden relative flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-[#9C38FF]/90 via-[#6F14D4]/90 to-[#2C0B5E]" />
              <div className="relative z-10 text-center text-white">
                <span className="text-[44px] font-black italic tracking-[-0.08em] leading-none">
                  F.
                </span>
                <p className="text-[10px] tracking-[0.26em] font-semibold opacity-85 mt-1">
                  WEB STUDIO
                </p>
              </div>
            </div>
            <div className="w-[74px] lg:w-[86px] h-[142px] lg:h-[162px] rounded-[20px] bg-[#160D2A] border-[4px] border-[#261844] shadow-[0_20px_45px_rgba(68,18,128,0.28)] overflow-hidden relative flex items-center justify-center -ml-6 mt-6">
              <div className="absolute inset-0 bg-gradient-to-b from-[#A64DFF] to-[#4C0B96]" />
              <span className="relative z-10 text-[28px] font-black italic tracking-[-0.08em] text-white">
                F.
              </span>
            </div>
          </div>

          <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-7 lg:px-10 py-10 sm:py-12 lg:py-14">
            <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-[#5F5570] uppercase mb-2.5">
              <span className="w-5 h-[2px] bg-[#7016D4] rounded-full" aria-hidden="true" />
              Our Digital Solutions
            </p>
            <h1 className="text-[32px] sm:text-[42px] lg:text-[48px] font-extrabold tracking-[-0.035em] text-[#15111E] leading-[1.06] max-w-[600px]">
              Websites{" "}
              <span className="bg-gradient-to-r from-[#8E2BFF] via-[#7016D4] to-[#560EB0] bg-clip-text text-transparent">
                &amp; Applications
              </span>
            </h1>
            <p className="mt-3 text-[14px] sm:text-[15px] text-[#5C536B] max-w-[520px] leading-relaxed">
              Live websites and web/mobile applications designed, built, and hosted by
              Fiction Studio — plus custom builds for clients.
            </p>

            {/* Filter Pills */}
            <div className="mt-7 flex flex-wrap items-center gap-2">
              {(["All", "Websites", "Applications"] as SolutionFilter[]).map(
                (filter) => {
                  const isActive = activeFilter === filter;
                  return (
                    <button
                      type="button"
                      key={filter}
                      onClick={() => setActiveFilter(filter)}
                      className={`whitespace-nowrap px-5 py-2 rounded-full text-[12.5px] font-semibold transition-all duration-200 cursor-pointer ${
                        isActive
                          ? "btn-purple text-white"
                          : "bg-white text-[#2F273E] border border-[#E3D9F0] hover:border-[#B68CE6] hover:text-[#7016D4]"
                      }`}
                    >
                      {filter}
                    </button>
                  );
                }
              )}
            </div>
          </div>
        </section>

        {/* Solutions Grid */}
        <section className="max-w-[1240px] mx-auto px-5 sm:px-7 lg:px-10 py-10 lg:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredSolutions.map((item) => {
              const Icon = SOLUTION_ICONS[item.iconName];
              return (
                <div
                  key={item.id}
                  className="bg-white border border-[#EBE4F4] rounded-[22px] overflow-hidden card-shadow card-shadow-hover flex flex-col justify-between"
                >
                  <div>
                    {/* Colored visual header strip */}
                    <div
                      className={`relative h-[108px] bg-gradient-to-br ${item.gradient} p-5 flex items-center justify-between overflow-hidden`}
                    >
                      <div
                        className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full bg-white/15 blur-xl pointer-events-none"
                        aria-hidden="true"
                      />
                      <span className="relative z-10 w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 text-white flex items-center justify-center">
                        <Icon size={24} strokeWidth={2} />
                      </span>
                      <span
                        className={`relative z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold backdrop-blur-sm ${
                          item.status === "Live"
                            ? "bg-black/28 text-white"
                            : "bg-white/22 text-white"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            item.status === "Live"
                              ? "bg-[#4ADE80]"
                              : item.status === "Coming Soon"
                                ? "bg-[#FDE68A]"
                                : "bg-[#D8B4FE]"
                          }`}
                        />
                        {item.status}
                      </span>
                    </div>

                    <div className="p-5">
                      <span className="inline-block text-[10.5px] font-bold px-2.5 py-0.5 rounded-full bg-[#F5EFFC] text-[#6614C4] mb-2">
                        {item.kind === "Websites" ? "Website" : "Application"}
                      </span>
                      <h2 className="text-[18px] font-extrabold text-[#15111E] leading-snug">
                        {item.name}
                      </h2>
                      <p className="text-[13px] text-[#665E73] leading-[1.55] mt-1.5">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-[#F2EDF8] flex items-center justify-end">
                    {item.url ? (
                      <a
                        href={safeHref(item.url)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#7016D4] hover:text-[#4F0BA0] transition-colors"
                      >
                        {item.ctaLabel}
                        <ArrowUpRight size={15} strokeWidth={2.4} />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleOpenQuote(item.quoteOption)}
                        className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#7016D4] hover:text-[#4F0BA0] transition-colors cursor-pointer"
                      >
                        {item.ctaLabel}
                        <ArrowUpRight size={15} strokeWidth={2.4} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Client Custom Development Showcase Card */}
          <div className="mt-12 rounded-[26px] bg-gradient-to-br from-[#2B0F58] via-[#48148C] to-[#230B46] text-white p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center shadow-[0_22px_50px_rgba(46,16,86,0.22)]">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-[#E5C9FF] text-[11px] font-bold tracking-wider uppercase mb-3">
                <Sparkles size={12} />
                Built For Clients
              </span>
              <h2 className="text-[26px] sm:text-[32px] font-extrabold leading-tight tracking-[-0.025em]">
                Need a Custom Website or App?
              </h2>
              <p className="text-[14px] text-white/85 mt-2 leading-relaxed max-w-xl">
                From personal portfolios and business sites to AI-powered dashboards and
                utility apps — I design, code, and host clean digital solutions tailored
                to your goals.
              </p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[13px] text-white/90">
                {[
                  "Fast & mobile-responsive design",
                  "WhatsApp & inquiry integrations",
                  "Hosting & domain launch support",
                  "Ongoing updates & maintenance",
                ].map((point) => (
                  <p key={point} className="flex items-center gap-2">
                    <Check size={15} className="text-[#C77BFF] shrink-0" />
                    <span>{point}</span>
                  </p>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5 flex lg:justify-end">
              <button
                type="button"
                onClick={() => handleOpenQuote("Website Development")}
                className="bg-white text-[#1E1032] font-bold text-[14px] px-7 py-3.5 rounded-full inline-flex items-center gap-2 shadow-[0_12px_28px_rgba(16,4,36,0.3)] hover:scale-105 transition-transform cursor-pointer"
              >
                Build With Fiction Studio
                <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <QuoteModal
        open={quoteOpen}
        defaultService={quoteService}
        onClose={() => setQuoteOpen(false)}
      />
    </div>
  );
}
