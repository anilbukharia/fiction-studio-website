"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Play,
  PlayCircle,
  X,
  Sparkles,
  Calendar,
  ArrowUpRight,
  ArrowRight,
  Clapperboard,
  Camera,
  Film,
  Layers,
  Box,
  Home,
  Smartphone,
  Monitor,
  Instagram,
} from "lucide-react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { QuoteModal } from "./QuoteModal";
import { InstagramEmbed } from "./InstagramEmbed";
import { useSiteContent } from "../context/SiteContentContext";
import {
  PORTFOLIO_CATEGORIES,
  PortfolioCategory,
  PortfolioWorkItem,
} from "../data/defaultSiteContent";
import { parseVideoUrl } from "@/lib/videoUrl";
import { safeHref } from "@/lib/safeUrl";

type PortfolioFilter = "All" | PortfolioCategory;

const FILTERS: PortfolioFilter[] = ["All", ...PORTFOLIO_CATEGORIES];

const FILTER_META: Record<
  PortfolioFilter,
  { label: string; icon?: React.ElementType }
> = {
  All: { label: "All Projects" },
  "Photo Editing": { label: "Photo Editing", icon: Camera },
  "Video Editing": { label: "Video Editing", icon: Film },
  "AI Videography": { label: "AI Videography", icon: Sparkles },
  "Motion Graphics": { label: "Motion Graphics", icon: Layers },
  VFX: { label: "VFX", icon: Clapperboard },
  "3D": { label: "3D", icon: Box },
  Animation: { label: "Animation", icon: PlayCircle },
  "Home Design": { label: "Home Design", icon: Home },
  "App Development": { label: "App Development", icon: Smartphone },
  "Website Development": { label: "Website Development", icon: Monitor },
};

function getYouTubeEmbedId(url?: string): string | null {
  if (!url) return null;
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

export function PortfolioPageClient() {
  const { content } = useSiteContent();
  const PORTFOLIO_WORKS = content.portfolioWorks;
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>("All");
  const [selectedWork, setSelectedWork] = useState<PortfolioWorkItem | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteService, setQuoteService] = useState<string | undefined>(undefined);

  const handleOpenQuote = (service?: string) => {
    setQuoteService(service);
    setQuoteOpen(true);
  };

  const filteredWorks =
    activeFilter === "All"
      ? PORTFOLIO_WORKS
      : PORTFOLIO_WORKS.filter((item) => item.category === activeFilter);

  const selectedEmbedId = getYouTubeEmbedId(selectedWork?.youtubeUrl);
  const selectedParsedVideo = parseVideoUrl(selectedWork?.youtubeUrl);
  const selectedIsInstagram = selectedParsedVideo?.platform === "instagram";
  const selectedExternalUrl = selectedWork?.youtubeUrl?.trim()
    ? safeHref(selectedWork.youtubeUrl, "")
    : "";

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader onOpenQuote={handleOpenQuote} activePage="portfolio" />

      <main className="flex-1">
        {/* Hero Banner (Two-column layout with cinematic banner + full-width category filter bar below) */}
        <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#FAF7FE] to-[#F3ECFD] border-b border-[#EFEAF7]">
          <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-7 lg:px-10 pt-9 pb-8 sm:pt-11 sm:pb-9 lg:pt-12 lg:pb-10">
            {/* Two-Column Hero Content */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 md:gap-8 lg:gap-10 items-center">
              {/* Left Column: Eyebrow, Heading & Description */}
              <div className="lg:col-span-5">
                <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-[#5F5570] uppercase mb-2.5">
                  <span
                    className="w-5 h-[2px] bg-[#7016D4] rounded-full"
                    aria-hidden="true"
                  />
                  Our Portfolio
                </p>
                <h1 className="text-[36px] sm:text-[44px] lg:text-[50px] font-extrabold tracking-[-0.035em] text-[#15111E] leading-[1.05]">
                  Completed{" "}
                  <span className="bg-gradient-to-r from-[#8E2BFF] via-[#7016D4] to-[#560EB0] bg-clip-text text-transparent">
                    Works
                  </span>
                </h1>
                <p className="mt-3.5 text-[14px] sm:text-[15px] text-[#5C536B] leading-[1.65] max-w-[520px]">
                  A showcase of our creative and digital projects across Photo
                  Editing, Video Editing, AI Videography, Motion Graphics, VFX,
                  3D, Animation, Home Design, App Development and Website
                  Development.
                </p>
              </div>

              {/* Right Column: Cinematic Horizontal Banner */}
              <div className="lg:col-span-7">
                <div className="relative mx-auto w-full px-1.5 sm:px-3">
                  {/* Subtle decorative lavender angled accent on the left */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute left-0 top-2 bottom-2 w-24 rounded-[22px] bg-gradient-to-b from-[#EAE0F9] via-[#F2EBFC] to-transparent -skew-x-[10deg] pointer-events-none"
                  />
                  {/* Thin purple angled accent bar peeking on the right edge */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute right-0.5 top-3 bottom-3 w-4 rounded-r-[20px] bg-gradient-to-b from-[#9333EA] to-[#5B0FB3] -skew-x-[10deg] pointer-events-none"
                  />

                  {/* Main Cinematic Banner */}
                  <div className="relative overflow-hidden rounded-[22px] sm:rounded-[26px] sm:-skew-x-[10deg] bg-[#160A2B] shadow-[0_22px_52px_rgba(68,18,128,0.22)] aspect-[16/7.4] sm:aspect-[16/6.2] lg:aspect-[16/5.4]">
                    {/* Un-skew image wrapper so warrior visual stays crisp and undistorted */}
                    <div className="relative w-full h-full sm:skew-x-[10deg] sm:scale-[1.16]">
                      <img
                        src="/images/vfx-warrior.jpg"
                        alt="Fiction Studio cinematic VFX warrior showcase"
                        className="w-full h-full object-cover object-[42%_22%]"
                      />
                      {/* Cinematic dark purple gradient overlay */}
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(90deg, rgba(16,8,34,0.28) 0%, rgba(16,8,34,0.08) 38%, rgba(42,10,88,0.78) 68%, rgba(76,16,148,0.96) 100%)",
                        }}
                        aria-hidden="true"
                      />
                      {/* Right-side Fiction Studio Branding */}
                      <div className="absolute inset-y-0 right-[6%] sm:right-[10%] lg:right-[11%] flex flex-col items-center justify-center text-white text-center select-none">
                        <Clapperboard
                          className="w-7 h-7 sm:w-9 sm:h-9 lg:w-10 lg:h-10 mb-1.5 opacity-95 drop-shadow-[0_4px_12px_rgba(0,0,0,0.35)]"
                          strokeWidth={1.7}
                          aria-hidden="true"
                        />
                        <p className="font-extrabold text-[17px] sm:text-[22px] lg:text-[26px] tracking-[0.06em] leading-none drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
                          FICTION
                        </p>
                        <p className="text-[9.5px] sm:text-[11px] lg:text-[12px] font-semibold tracking-[0.3em] text-white/90 mt-1">
                          STUDIO
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Category Filter Bar Below Both Hero Columns */}
            <div className="mt-7 lg:mt-8 -mx-5 px-5 sm:mx-0 sm:px-0 pt-1 pb-2 sm:py-0 flex flex-nowrap sm:flex-wrap items-center gap-2 overflow-x-auto sm:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                const meta = FILTER_META[filter];
                const Icon = meta.icon;
                const count =
                  filter === "All"
                    ? PORTFOLIO_WORKS.length
                    : PORTFOLIO_WORKS.filter((item) => item.category === filter)
                        .length;
                return (
                  <button
                    type="button"
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`shrink-0 h-[38px] sm:h-[40px] px-3.5 rounded-full text-[12.5px] font-semibold whitespace-nowrap inline-flex items-center gap-2 transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "btn-purple text-white max-sm:!shadow-none sm:shadow-[0_8px_20px_rgba(112,22,212,0.28)]"
                        : "bg-white text-[#1E162B] border border-[#E5DDF1] shadow-none hover:border-[#B68CE6] hover:text-[#7016D4]"
                    }`}
                  >
                    {Icon && (
                      <Icon
                        size={14}
                        strokeWidth={2}
                        className={isActive ? "text-white" : "text-[#6D1ED4]"}
                        aria-hidden="true"
                      />
                    )}
                    <span>{meta.label}</span>
                    <span
                      className={`min-w-[20px] h-[20px] px-1.5 rounded-full text-[11px] font-bold inline-flex items-center justify-center leading-none ${
                        isActive
                          ? "bg-white/25 text-white"
                          : "bg-[#F3E9FF] text-[#6A14CC]"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Works Grid */}
        <section className="max-w-[1240px] mx-auto px-5 sm:px-7 lg:px-10 py-10 lg:py-12">
          {filteredWorks.length === 0 ? (
            <div className="rounded-[24px] border border-[#EAE0F6] bg-[#FAF7FE] p-12 text-center">
              <h2 className="text-[18px] font-extrabold text-[#15111E]">
                No projects in {activeFilter} yet
              </h2>
              <p className="text-[13.5px] text-[#665E73] mt-1.5">
                New {activeFilter} work will appear here as soon as it is published.
              </p>
              <button
                type="button"
                onClick={() => handleOpenQuote(activeFilter)}
                className="mt-5 btn-purple px-5 py-2.5 rounded-full text-[13px] font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer"
              >
                Request a {activeFilter} Project
                <ArrowUpRight size={14} />
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredWorks.map((work) => {
                const parsedVideo = parseVideoUrl(work.youtubeUrl);
                const isIg = parsedVideo?.platform === "instagram";
                const externalUrl = work.youtubeUrl?.trim()
                  ? safeHref(work.youtubeUrl, "")
                  : "";
                return (
                  <div key={work.id} className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => setSelectedWork(work)}
                      className="group text-left focus:outline-none cursor-pointer"
                    >
                      <div className="relative aspect-[16/10] rounded-[18px] overflow-hidden bg-[#1D1529] shadow-[0_12px_28px_rgba(32,12,56,0.12)]">
                        <img
                          src={work.image}
                          alt={work.title}
                          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                            work.objectPosition || "object-center"
                          }`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

                        <span className="absolute left-3 bottom-3 w-9 h-9 rounded-full bg-black/45 backdrop-blur-md border border-white/60 text-white flex items-center justify-center transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#7016D4]">
                          {isIg ? (
                            <Instagram size={15} />
                          ) : (
                            <Play size={14} fill="currentColor" className="ml-0.5" />
                          )}
                        </span>

                        <span className="absolute right-3 bottom-3 px-2.5 py-0.5 rounded-md bg-black/65 backdrop-blur-sm text-white text-[11px] font-semibold">
                          {work.duration}
                        </span>
                      </div>

                      <div className="mt-3 flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h2 className="text-[15.5px] font-extrabold text-[#15111E] group-hover:text-[#7016D4] transition-colors truncate">
                            {work.title}
                          </h2>
                          <p className="text-[12.5px] font-medium text-[#6B6378] mt-0.5">
                            {work.subtitle}
                          </p>
                        </div>
                        <span className="shrink-0 text-[10.5px] font-bold px-2.5 py-0.5 rounded-full bg-[#F5EFFC] text-[#6614C4] mt-0.5">
                          {work.category}
                        </span>
                      </div>
                    </button>

                    {externalUrl && (
                      <a
                        href={externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-[12px] font-bold text-[#7016D4] hover:text-[#4E0D99] hover:underline w-fit"
                      >
                        Visit Link
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Bottom CTA */}
          <div className="mt-12 rounded-[24px] bg-gradient-to-r from-[#FAF7FE] to-[#F1E6FF] border border-[#E7DAF7] p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div>
              <h2 className="text-[22px] sm:text-[26px] font-extrabold text-[#15111E] tracking-[-0.025em]">
                Want something like this for your brand?
              </h2>
              <p className="text-[13.5px] text-[#615871] mt-1">
                Explore our transparent packages or share your project idea on WhatsApp.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/services"
                className="btn-outline px-5 py-2.5 rounded-full text-[13px] font-semibold text-[#1D162B] inline-flex items-center gap-1.5"
              >
                View Pricing
                <ArrowRight size={14} />
              </Link>
              <button
                type="button"
                onClick={() => handleOpenQuote()}
                className="btn-purple px-5 py-2.5 rounded-full text-[13px] font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer"
              >
                Get a Quote
                <ArrowUpRight size={14} />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Lightbox Modal */}
      {selectedWork && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#120A1E]/75 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedWork.title}
          onClick={() => setSelectedWork(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-white rounded-[26px] shadow-[0_30px_80px_rgba(12,4,28,0.45)] animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`relative bg-[#160F24] ${
                selectedIsInstagram ? "w-full" : "aspect-[16/9]"
              }`}
            >
              {selectedEmbedId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${selectedEmbedId}?autoplay=1&rel=0`}
                  title={selectedWork.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : selectedIsInstagram && selectedParsedVideo ? (
                <InstagramEmbed
                  url={selectedParsedVideo.canonicalUrl}
                  title={selectedWork.title}
                  fallbackImage={selectedWork.image}
                />
              ) : (
                <>
                  <img
                    src={selectedWork.image}
                    alt={selectedWork.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <div className="absolute left-5 bottom-4 right-5 flex items-end justify-between text-white">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#7016D4]/90 mb-2">
                        <Sparkles size={11} />
                        {selectedWork.category}
                      </span>
                      <h3 className="text-[22px] sm:text-[26px] font-extrabold leading-tight">
                        {selectedWork.title}
                      </h3>
                      <p className="text-[13px] text-white/85">{selectedWork.subtitle}</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-black/60 text-white text-[12px] font-semibold">
                      {selectedWork.duration}
                    </span>
                  </div>
                </>
              )}
              <button
                type="button"
                onClick={() => setSelectedWork(null)}
                aria-label="Close preview"
                className="absolute right-4 top-4 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md text-white flex items-center justify-center hover:bg-black/85 transition-colors cursor-pointer z-20"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6">
              {(selectedEmbedId || selectedIsInstagram) && (
                <div className="mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F5EFFC] text-[#7016D4] mb-1.5">
                    {selectedIsInstagram ? (
                      <Instagram size={11} />
                    ) : (
                      <Sparkles size={11} />
                    )}
                    {selectedWork.category}
                  </span>
                  <h3 className="text-[20px] sm:text-[24px] font-extrabold text-[#15111E] leading-tight">
                    {selectedWork.title}
                  </h3>
                  <p className="text-[13px] text-[#6B6378]">
                    {selectedWork.subtitle}
                  </p>
                </div>
              )}

              <p className="text-[14px] leading-[1.7] text-[#4C4458]">
                {selectedWork.description}
              </p>

              <div className="flex flex-wrap items-center gap-2 mt-4">
                {selectedWork.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 rounded-full text-[11.5px] font-semibold bg-[#F5EFFC] text-[#6014B8]"
                  >
                    {tool}
                  </span>
                ))}
                <span className="ml-auto inline-flex items-center gap-1 text-[12px] text-[#787085] font-medium">
                  <Calendar size={13} />
                  {selectedWork.year}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 mt-6 pt-5 border-t border-[#EFEAF6]">
                {selectedExternalUrl && (
                  <a
                    href={selectedExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline px-4 py-2.5 rounded-full text-[13px] font-semibold text-[#7016D4] inline-flex items-center gap-1.5 mr-auto"
                  >
                    {selectedIsInstagram ? "Open on Instagram" : "Visit Link"}
                    <ArrowUpRight size={14} />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedWork(null)}
                  className="btn-outline px-5 py-2.5 rounded-full text-[13px] font-semibold text-[#2A2336] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const opt = selectedWork.quoteOption;
                    setSelectedWork(null);
                    handleOpenQuote(opt);
                  }}
                  className="btn-purple px-5 py-2.5 rounded-full text-[13px] font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer"
                >
                  Request Similar Project
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <SiteFooter />
      <QuoteModal
        open={quoteOpen}
        defaultService={quoteService}
        onClose={() => setQuoteOpen(false)}
      />
    </div>
  );
}
