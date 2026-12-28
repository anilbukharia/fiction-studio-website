"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Play, X, Sparkles, Calendar, ArrowUpRight } from "lucide-react";
import { useSiteContent } from "../context/SiteContentContext";
import {
  DEFAULT_SITE_CONTENT,
  PortfolioWorkItem,
} from "../data/defaultSiteContent";

type HomeProjectFilter = "All" | "VFX" | "Editing" | "AI Video" | "Home Design";

const HOME_PROJECT_FILTERS: HomeProjectFilter[] = [
  "All",
  "VFX",
  "Editing",
  "AI Video",
  "Home Design",
];

function getYouTubeEmbedId(url?: string): string | null {
  if (!url) return null;
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

function matchesHomeFilter(
  category: PortfolioWorkItem["category"],
  filter: HomeProjectFilter
): boolean {
  if (filter === "All") return true;
  if (filter === "Editing") return category === "Video Editing";
  if (filter === "AI Video") return category === "AI Videography";
  return category === filter;
}

interface ProjectsSectionProps {
  onOpenQuote: (defaultService?: string) => void;
}

export function ProjectsSection({ onOpenQuote }: ProjectsSectionProps) {
  const { content } = useSiteContent();
  const [activeCategory, setActiveCategory] = useState<HomeProjectFilter>("All");
  const [selectedProject, setSelectedProject] = useState<PortfolioWorkItem | null>(null);
  const [mobileIndex, setMobileIndex] = useState(0);

  const sourceProjects =
    content.portfolioWorks && content.portfolioWorks.length > 0
      ? content.portfolioWorks
      : DEFAULT_SITE_CONTENT.portfolioWorks;

  const filteredProjects = sourceProjects
    .filter((p) => matchesHomeFilter(p.category, activeCategory))
    .slice(0, 4);

  const activeMobileProject =
    filteredProjects.length > 0
      ? filteredProjects[mobileIndex % filteredProjects.length]
      : undefined;

  const selectedEmbedId = getYouTubeEmbedId(selectedProject?.youtubeUrl);

  return (
    <section
      id="portfolio"
      className="max-w-[1240px] mx-auto px-5 sm:px-7 lg:px-10 py-6 lg:py-8"
    >
      <div className="bg-gradient-to-br from-[#F7F3FC] via-[#FBF9FE] to-[#F3ECFC] border border-[#ECE4F7] rounded-[26px] p-5 sm:p-8 lg:p-9">
        {/* Header & Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6 lg:mb-7">
          <div className="flex items-end justify-between lg:block">
            <div>
              <p className="hidden lg:inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-[#5F5570] uppercase mb-2">
                <span className="w-5 h-[2px] bg-[#7016D4] rounded-full" aria-hidden="true" />
                Featured Work
              </p>
              <h2 className="text-[25px] sm:text-[31px] lg:text-[34px] font-extrabold tracking-[-0.03em] text-[#15111E] leading-tight">
                Selected Projects
              </h2>
              <p className="hidden lg:block text-[14px] text-[#665E73] mt-1.5">
                A glimpse of our best creative works across different domains.
              </p>
            </div>

            {/* Mobile View All Link */}
            <Link
              href="/portfolio"
              className="lg:hidden inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#1E172B] hover:text-[#7016D4] shrink-0"
            >
              View All
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* Interactive Category Filter Pills */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 sm:gap-2 pb-0.5">
            {HOME_PROJECT_FILTERS.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  type="button"
                  key={category}
                  onClick={() => {
                    setActiveCategory(category);
                    setMobileIndex(0);
                  }}
                  className={`whitespace-nowrap px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[12px] sm:text-[12.5px] font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "btn-purple text-white"
                      : "bg-white text-[#31293F] border border-[#E4DBEF] hover:border-[#BE9CE6] hover:text-[#7016D4]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="py-10 text-center text-[13.5px] text-[#6B6378] font-medium">
            No projects in this category yet.
          </div>
        ) : (
          <>
            {/* Desktop / Tablet Grid */}
            <div
              className={`hidden sm:grid gap-5 ${
                filteredProjects.length === 1
                  ? "grid-cols-1 max-w-md"
                  : filteredProjects.length === 2
                    ? "grid-cols-2"
                    : "sm:grid-cols-2 lg:grid-cols-4"
              }`}
            >
              {filteredProjects.map((project) => (
                <button
                  type="button"
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group text-left focus:outline-none cursor-pointer"
                >
                  <div className="relative aspect-[16/10] rounded-[16px] overflow-hidden bg-[#1D1529] shadow-[0_10px_26px_rgba(32,12,56,0.12)]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                        project.objectPosition || ""
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

                    {/* Play Button Bottom Left */}
                    <span className="absolute left-3 bottom-3 w-9 h-9 rounded-full bg-black/45 backdrop-blur-md border border-white/60 text-white flex items-center justify-center transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#7016D4]">
                      <Play size={14} fill="currentColor" className="ml-0.5" />
                    </span>

                    {/* Duration Pill Bottom Right */}
                    <span className="absolute right-3 bottom-3 px-2.5 py-0.5 rounded-md bg-black/65 backdrop-blur-sm text-white text-[11px] font-semibold tracking-wide">
                      {project.duration}
                    </span>
                  </div>

                  <h3 className="mt-3 text-[15.5px] font-bold text-[#15111E] group-hover:text-[#7016D4] transition-colors truncate">
                    {project.title}
                  </h3>
                  <p className="text-[12.5px] font-medium text-[#6B6378] mt-0.5">
                    {project.subtitle}
                  </p>
                </button>
              ))}
            </div>

            {/* Mobile Carousel Card matching mobile mockup */}
            <div className="sm:hidden">
              {activeMobileProject && (
                <button
                  type="button"
                  onClick={() => setSelectedProject(activeMobileProject)}
                  className="w-full text-left group cursor-pointer"
                >
                  <div className="relative aspect-[16/10] rounded-[18px] overflow-hidden bg-[#1D1529] shadow-[0_12px_28px_rgba(32,12,56,0.16)]">
                    <img
                      src={activeMobileProject.image}
                      alt={activeMobileProject.title}
                      className={`w-full h-full object-cover ${
                        activeMobileProject.objectPosition || ""
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                    <span className="absolute left-3.5 bottom-3.5 w-10 h-10 rounded-full bg-black/45 backdrop-blur-md border border-white/70 text-white flex items-center justify-center">
                      <Play size={15} fill="currentColor" className="ml-0.5" />
                    </span>
                    <span className="absolute right-3.5 bottom-3.5 px-2.5 py-1 rounded-md bg-black/65 text-white text-[12px] font-semibold">
                      {activeMobileProject.duration}
                    </span>
                  </div>
                  <h3 className="mt-3 text-[18px] font-extrabold text-[#15111E]">
                    {activeMobileProject.title}
                  </h3>
                  <p className="text-[13px] font-medium text-[#6B6378] mt-0.5">
                    {activeMobileProject.subtitle}
                  </p>
                </button>
              )}

              {/* Pagination Dots */}
              {filteredProjects.length > 1 && (
                <div className="flex items-center justify-center gap-2 mt-5">
                  {filteredProjects.map((proj, i) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => setMobileIndex(i)}
                      aria-label={`View ${proj.title}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        i === mobileIndex % filteredProjects.length
                          ? "w-6 bg-[#7016D4]"
                          : "w-2 bg-[#D3C4E8]"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Project Lightbox Preview Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#120A1E]/75 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl bg-white rounded-[26px] overflow-hidden shadow-[0_30px_80px_rgba(12,4,28,0.45)] animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-[#160F24]">
              {selectedEmbedId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${selectedEmbedId}?autoplay=1&rel=0`}
                  title={selectedProject.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <>
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className={`w-full h-full object-cover ${
                      selectedProject.objectPosition || ""
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <div className="absolute left-5 bottom-4 right-5 flex items-end justify-between text-white">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#7016D4]/90 mb-2">
                        <Sparkles size={11} />
                        {selectedProject.category}
                      </span>
                      <h3 className="text-[22px] sm:text-[26px] font-extrabold leading-tight">
                        {selectedProject.title}
                      </h3>
                      <p className="text-[13px] text-white/85">
                        {selectedProject.subtitle}
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-black/60 text-white text-[12px] font-semibold">
                      {selectedProject.duration}
                    </span>
                  </div>
                </>
              )}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close preview"
                className="absolute right-4 top-4 w-9 h-9 rounded-full bg-black/50 backdrop-blur-md text-white flex items-center justify-center hover:bg-black/75 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6">
              {selectedEmbedId && (
                <div className="mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F5EFFC] text-[#7016D4] mb-1.5">
                    <Sparkles size={11} />
                    {selectedProject.category}
                  </span>
                  <h3 className="text-[20px] sm:text-[24px] font-extrabold text-[#15111E] leading-tight">
                    {selectedProject.title}
                  </h3>
                  <p className="text-[13px] text-[#6B6378]">
                    {selectedProject.subtitle}
                  </p>
                </div>
              )}

              <p className="text-[14px] leading-[1.7] text-[#4C4458]">
                {selectedProject.description}
              </p>

              <div className="flex flex-wrap items-center gap-2 mt-4">
                {selectedProject.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 rounded-full text-[11.5px] font-semibold bg-[#F5EFFC] text-[#6014B8]"
                  >
                    {tool}
                  </span>
                ))}
                <span className="ml-auto inline-flex items-center gap-1 text-[12px] text-[#787085] font-medium">
                  <Calendar size={13} />
                  {selectedProject.year}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 mt-6 pt-5 border-t border-[#EFEAF6]">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="btn-outline px-5 py-2.5 rounded-full text-[13px] font-semibold text-[#2A2336] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const targetService =
                      selectedProject.quoteOption || selectedProject.category;
                    setSelectedProject(null);
                    onOpenQuote(targetService);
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
    </section>
  );
}
