"use client";

import React, { useState, useEffect } from "react";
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
  Globe,
  Layers,
  ExternalLink,
  X,
} from "lucide-react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { QuoteModal } from "./QuoteModal";
import { useSiteContent } from "../context/SiteContentContext";
import { DigitalSolutionItem } from "../data/defaultSiteContent";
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

const FILTER_ICONS: Record<SolutionFilter, React.ElementType> = {
  All: Layers,
  Websites: Globe,
  Applications: Smartphone,
};

export function WebAppPageClient() {
  const { content } = useSiteContent();
  const SOLUTIONS = content.digitalSolutions;
  const [activeFilter, setActiveFilter] = useState<SolutionFilter>("All");
  const [selectedItem, setSelectedItem] = useState<DigitalSolutionItem | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteService, setQuoteService] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (!selectedItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [selectedItem]);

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
        {/* Hero Banner */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#F7F2FF] via-white to-[#EFE4FF] border-b border-[#EFEAF7]">
          {/* Soft ambient purple glow */}
          <div
            className="pointer-events-none absolute -top-24 right-[-6%] w-[520px] h-[520px] rounded-full bg-gradient-to-bl from-[#D8B4FE]/45 via-[#E9D5FF]/25 to-transparent blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-7 lg:px-10 py-10 sm:py-12 lg:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
              {/* Left Copy & Filters (All existing text preserved verbatim) */}
              <div className="lg:col-span-7">
                <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-[#5F5570] uppercase mb-2.5">
                  <span
                    className="w-5 h-[2px] bg-[#7016D4] rounded-full"
                    aria-hidden="true"
                  />
                  Our Digital Solutions
                </p>
                <h1 className="text-[36px] sm:text-[46px] lg:text-[52px] font-extrabold tracking-[-0.035em] text-[#15111E] leading-[1.04]">
                  Websites{" "}
                  <span className="bg-gradient-to-r from-[#8E2BFF] via-[#7016D4] to-[#560EB0] bg-clip-text text-transparent">
                    &amp; Applications
                  </span>
                </h1>
                <p className="mt-3.5 text-[14.5px] sm:text-[15.5px] text-[#5C536B] max-w-[540px] leading-[1.6]">
                  Live websites and web/mobile applications designed, built, and hosted by
                  Fiction Studio — plus custom builds for clients.
                </p>

                {/* Filter Pills with Icons & Live Counts */}
                <div className="mt-7 flex flex-wrap items-center gap-2.5">
                  {(["All", "Websites", "Applications"] as SolutionFilter[]).map(
                    (filter) => {
                      const isActive = activeFilter === filter;
                      const FilterIcon = FILTER_ICONS[filter];
                      const count =
                        filter === "All"
                          ? SOLUTIONS.length
                          : SOLUTIONS.filter((s) => s.kind === filter).length;
                      return (
                        <button
                          type="button"
                          key={filter}
                          onClick={() => setActiveFilter(filter)}
                          className={`whitespace-nowrap h-[40px] px-4 rounded-full text-[13px] font-semibold inline-flex items-center gap-2 transition-all duration-200 cursor-pointer ${
                            isActive
                              ? "btn-purple text-white max-sm:!shadow-none"
                              : "bg-white text-[#2F273E] border border-[#E3D9F0] hover:border-[#B68CE6] hover:text-[#7016D4]"
                          }`}
                        >
                          <FilterIcon
                            size={14}
                            strokeWidth={2}
                            className={isActive ? "text-white" : "text-[#4C3F63]"}
                            aria-hidden="true"
                          />
                          <span>{filter}</span>
                          <span
                            className={`text-[12px] font-bold ${
                              isActive ? "text-white/90" : "text-[#7A708B]"
                            }`}
                          >
                            ({count})
                          </span>
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              {/* Right Stylized Laptop + Smartphone Illustration */}
              <div
                className="lg:col-span-5 flex items-center justify-center lg:justify-end"
                aria-hidden="true"
              >
                <div className="relative flex items-end justify-center w-full max-w-[360px] sm:max-w-[400px] py-3">
                  {/* Soft lavender halo & dashed orbit ring */}
                  <div className="absolute right-4 sm:right-6 top-0 w-[230px] sm:w-[260px] h-[200px] sm:h-[225px] rounded-[48%_52%_44%_56%/50%_46%_54%_50%] bg-gradient-to-tr from-[#E9D5FF]/70 via-[#DFC4FF]/55 to-[#F6EEFF]/80 pointer-events-none" />
                  <div className="absolute left-3 sm:left-4 top-2 w-[250px] sm:w-[280px] h-[195px] sm:h-[215px] rounded-full border-2 border-dashed border-[#C7A1F5]/55 pointer-events-none" />

                  {/* Laptop Device */}
                  <div className="relative z-10 flex flex-col items-center -mr-8 sm:-mr-10">
                    <div className="w-[228px] sm:w-[268px] aspect-[16/10] rounded-t-[14px] rounded-b-[4px] bg-[#160D2A] p-[7px] sm:p-[8px] shadow-[0_22px_50px_rgba(68,18,128,0.28)] border border-[#2F1E52]">
                      <div className="w-full h-full rounded-[8px] bg-gradient-to-br from-[#9C38FF] via-[#6F14D4] to-[#2C0B5E] relative flex flex-col items-center justify-center overflow-hidden">
                        <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-white/15 blur-xl" />
                        <span className="relative z-10 text-[40px] sm:text-[48px] font-black italic tracking-[-0.08em] text-white leading-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.28)]">
                          F.
                        </span>
                        <p className="relative z-10 text-[9px] sm:text-[10px] tracking-[0.26em] font-semibold text-white/90 mt-1">
                          WEB STUDIO
                        </p>
                      </div>
                    </div>
                    {/* Metallic laptop base */}
                    <div className="w-[264px] sm:w-[310px] h-[10px] sm:h-[11px] rounded-b-xl bg-gradient-to-b from-[#ECEBF2] via-[#D4D2DF] to-[#ABA8B9] shadow-[0_10px_20px_rgba(32,12,56,0.18)] flex items-start justify-center">
                      <span className="w-12 h-[3px] rounded-b-md bg-[#9F9BB0]/70" />
                    </div>
                  </div>

                  {/* Overlapping Smartphone Device */}
                  <div className="relative z-20 w-[78px] sm:w-[92px] h-[152px] sm:h-[178px] rounded-[18px] sm:rounded-[20px] bg-[#160D2A] p-[5px] shadow-[0_22px_45px_rgba(52,14,104,0.34)] border border-[#322059] mb-1">
                    <div className="absolute top-[7px] left-1/2 -translate-x-1/2 w-8 h-[4px] rounded-full bg-black/70 z-20" />
                    <div className="w-full h-full rounded-[13px] sm:rounded-[15px] bg-gradient-to-b from-[#A64DFF] via-[#7016D4] to-[#420987] flex flex-col items-center justify-center relative overflow-hidden">
                      <span className="text-[26px] sm:text-[30px] font-black italic tracking-[-0.08em] text-white leading-none">
                        F.
                      </span>
                      <p className="text-[5.5px] sm:text-[6.5px] tracking-[0.22em] font-semibold text-white/85 mt-1">
                        WEB STUDIO
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Solutions Grid (3 compact cards per row on desktop, 1 column on mobile) */}
        <section className="max-w-[1240px] mx-auto px-5 sm:px-7 lg:px-10 py-10 lg:py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSolutions.map((item) => {
              const Icon = SOLUTION_ICONS[item.iconName] || Monitor;
              const externalUrl = item.url ? safeHref(item.url, "") : "";
              return (
                <div
                  key={item.id}
                  className="bg-white border border-[#EBE4F4] rounded-[24px] overflow-hidden card-shadow card-shadow-hover flex flex-col justify-between p-2.5 sm:p-3"
                >
                  <div>
                    {/* Large Compact Thumbnail Preview */}
                    <div
                      className={`relative aspect-[16/9] rounded-[18px] bg-gradient-to-br ${item.gradient} overflow-hidden flex items-center justify-center`}
                    >
                      {/* Subtle atmospheric glow & stylized mini browser chrome */}
                      <div
                        className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-white/18 blur-2xl pointer-events-none"
                        aria-hidden="true"
                      />
                      <div
                        className="absolute -left-6 -bottom-10 w-36 h-36 rounded-full bg-black/20 blur-2xl pointer-events-none"
                        aria-hidden="true"
                      />

                      {/* Decorative mini UI window */}
                      <div
                        className="absolute inset-x-6 bottom-0 h-[66%] rounded-t-xl bg-black/22 border border-white/18 backdrop-blur-[2px] p-3 flex flex-col gap-2 pointer-events-none"
                        aria-hidden="true"
                      >
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-white/40" />
                          <span className="w-2 h-2 rounded-full bg-white/30" />
                          <span className="w-2 h-2 rounded-full bg-white/25" />
                          <span className="ml-2 h-2 flex-1 max-w-[110px] rounded-full bg-white/20" />
                        </div>
                        <div className="flex-1 flex flex-col items-center justify-center gap-1.5 text-center pb-2">
                          <Icon
                            size={24}
                            strokeWidth={1.8}
                            className="text-white/90"
                          />
                          <p className="text-[12.5px] font-extrabold text-white/95 tracking-tight line-clamp-1 px-2">
                            {item.name}
                          </p>
                          <div className="w-2/3 h-1.5 rounded-full bg-white/25" />
                        </div>
                      </div>

                      {/* Top-Left App Icon Badge */}
                      <span className="absolute left-3 top-3 z-10 w-11 h-11 rounded-[14px] bg-white/20 backdrop-blur-md border border-white/35 text-white flex items-center justify-center shadow-[0_8px_20px_rgba(0,0,0,0.2)]">
                        <Icon size={21} strokeWidth={2} />
                      </span>

                      {/* Top-Right Status Badge */}
                      <span className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#15111E] text-[11.5px] font-bold shadow-[0_6px_16px_rgba(0,0,0,0.18)]">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            item.status === "Live"
                              ? "bg-[#22C55E]"
                              : item.status === "Coming Soon"
                                ? "bg-[#F59E0B]"
                                : "bg-[#8B5CF6]"
                          }`}
                        />
                        {item.status}
                      </span>
                    </div>

                    {/* Card Content */}
                    <div className="px-2 pt-4 pb-2">
                      <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#F3E9FF] text-[#6A14CC] mb-2">
                        {item.kind === "Websites" ? "Website" : "Application"}
                      </span>

                      <div className="flex items-center gap-1.5 min-w-0">
                        <h2 className="text-[19px] font-extrabold text-[#15111E] leading-snug tracking-[-0.02em] truncate">
                          {item.name}
                        </h2>
                        {externalUrl && (
                          <a
                            href={externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${item.name}`}
                            className="text-[#7016D4] hover:text-[#4F0BA0] shrink-0"
                          >
                            <ExternalLink size={15} strokeWidth={2.3} />
                          </a>
                        )}
                      </div>

                      <p className="text-[13px] text-[#665E73] leading-[1.55] mt-1.5 line-clamp-2 min-h-[40px]">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Dual Action Buttons Row */}
                  <div className="px-2 pt-3 pb-1.5 grid grid-cols-2 gap-2.5">
                    {externalUrl ? (
                      <a
                        href={externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-purple h-[38px] px-3 rounded-full text-white text-[12px] font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
                      >
                        <Globe size={13} strokeWidth={2.2} className="shrink-0" />
                        <span className="truncate">{item.ctaLabel}</span>
                        <ArrowUpRight size={13} strokeWidth={2.4} className="shrink-0" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleOpenQuote(item.quoteOption)}
                        className="btn-purple h-[38px] px-3 rounded-full text-white text-[12px] font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
                      >
                        <span className="truncate">{item.ctaLabel}</span>
                        <ArrowUpRight size={13} strokeWidth={2.4} className="shrink-0" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      className="btn-outline h-[38px] px-3 rounded-full text-[#6A14CC] border-[#D8C2F5] text-[12px] font-semibold inline-flex items-center justify-center whitespace-nowrap cursor-pointer hover:border-[#7016D4]"
                    >
                      View Details
                    </button>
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

      {/* Project Details Modal (Uses strictly existing saved fields) */}
      {selectedItem && (() => {
        const DetailIcon = SOLUTION_ICONS[selectedItem.iconName] || Monitor;
        const detailUrl = selectedItem.url ? safeHref(selectedItem.url, "") : "";
        return (
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[#120A1E]/75 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.name}
            onClick={() => setSelectedItem(null)}
          >
            <div
              className="w-full max-w-lg bg-white rounded-[26px] overflow-hidden shadow-[0_30px_80px_rgba(12,4,28,0.45)] animate-modal-in"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className={`relative h-[160px] bg-gradient-to-br ${selectedItem.gradient} p-6 flex items-end justify-between`}
              >
                <span className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md border border-white/35 text-white flex items-center justify-center">
                  <DetailIcon size={24} strokeWidth={2} />
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#15111E] text-[11.5px] font-bold">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      selectedItem.status === "Live"
                        ? "bg-[#22C55E]"
                        : selectedItem.status === "Coming Soon"
                          ? "bg-[#F59E0B]"
                          : "bg-[#8B5CF6]"
                    }`}
                  />
                  {selectedItem.status}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Close modal"
                  className="absolute right-4 top-4 w-9 h-9 rounded-full bg-black/45 backdrop-blur-md text-white flex items-center justify-center hover:bg-black/70 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6">
                <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#F3E9FF] text-[#6A14CC] mb-2">
                  {selectedItem.kind === "Websites" ? "Website" : "Application"}
                </span>
                <h2 className="text-[22px] font-extrabold text-[#15111E] leading-snug">
                  {selectedItem.name}
                </h2>
                <p className="text-[14px] text-[#5C536B] leading-[1.65] mt-2">
                  {selectedItem.description}
                </p>

                <div className="mt-6 pt-5 border-t border-[#EFEAF6] flex flex-wrap items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="btn-outline px-5 py-2.5 rounded-full text-[13px] font-semibold text-[#2A2336] cursor-pointer"
                  >
                    Close
                  </button>
                  {detailUrl ? (
                    <a
                      href={detailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-purple px-5 py-2.5 rounded-full text-[13px] font-semibold text-white inline-flex items-center gap-1.5"
                    >
                      {selectedItem.ctaLabel}
                      <ArrowUpRight size={15} />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        const opt = selectedItem.quoteOption;
                        setSelectedItem(null);
                        handleOpenQuote(opt);
                      }}
                      className="btn-purple px-5 py-2.5 rounded-full text-[13px] font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      {selectedItem.ctaLabel}
                      <ArrowUpRight size={15} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      <SiteFooter />
      <QuoteModal
        open={quoteOpen}
        defaultService={quoteService}
        onClose={() => setQuoteOpen(false)}
      />
    </div>
  );
}
