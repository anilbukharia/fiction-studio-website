"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Plane,
  HeartPulse,
  LayoutGrid,
  Boxes,
  Monitor,
  Calculator,
  Smartphone,
} from "lucide-react";
import { useSiteContent } from "../context/SiteContentContext";
import { DEFAULT_SITE_CONTENT } from "../data/defaultSiteContent";
import { safeHref } from "@/lib/safeUrl";

interface AppStoreSectionProps {
  onOpenQuote: (defaultService?: string) => void;
}

const APP_ICONS = {
  box: Box,
  boxes: Boxes,
  plane: Plane,
  heart: HeartPulse,
  grid: LayoutGrid,
  monitor: Monitor,
  calculator: Calculator,
  smartphone: Smartphone,
};

export function AppStoreSection({ onOpenQuote }: AppStoreSectionProps) {
  const { content } = useSiteContent();
  const sourceSolutions =
    content.digitalSolutions && content.digitalSolutions.length > 0
      ? content.digitalSolutions
      : DEFAULT_SITE_CONTENT.digitalSolutions;

  // Select Applications strictly by category (prevents duplicates with WebsitesSection)
  const apps = sourceSolutions
    .filter((i) => i.kind === "Applications")
    .slice(0, 4);

  if (apps.length === 0) return null;

  const gridColsClass =
    apps.length === 1
      ? "grid-cols-1 max-w-md"
      : apps.length === 2
        ? "grid-cols-1 sm:grid-cols-2"
        : apps.length === 3
          ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <section
      id="apps"
      className="max-w-[1240px] mx-auto px-5 sm:px-7 lg:px-10 py-10 lg:py-12"
    >
      {/* Header Row */}
      <div className="flex items-end justify-between gap-4 mb-6">
        <div className="flex items-start gap-3">
          <span className="w-8 h-8 rounded-lg bg-[#F2E9FF] text-[#7016D4] flex items-center justify-center mt-0.5 shrink-0">
            <Box size={18} strokeWidth={2.2} />
          </span>
          <div>
            <h2 className="text-[22px] sm:text-[26px] font-extrabold tracking-[-0.025em] text-[#15111E] leading-tight">
              Applications
            </h2>
            <p className="text-[13px] text-[#6B6378] mt-1">
              Our digital Applications
            </p>
          </div>
        </div>

        <Link
          href="/web-app"
          className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#1E172B] hover:text-[#7016D4] transition-colors shrink-0"
        >
          View All Apps
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* Responsive product cards */}
      <div className={`grid gap-4 ${gridColsClass}`}>
        {apps.map((app) => {
          const Icon = APP_ICONS[app.iconName] || Box;
          return (
            <div
              key={app.id}
              className="bg-gradient-to-b from-[#FAF8FE] to-white border border-[#ECE6F5] rounded-[20px] p-5 card-shadow card-shadow-hover flex flex-col justify-between"
            >
              <div className="flex items-start gap-3.5">
                <div
                  className={`w-12 h-12 rounded-[14px] bg-gradient-to-br ${app.gradient} text-white flex items-center justify-center shrink-0 shadow-[0_10px_20px_rgba(32,12,56,0.16)]`}
                >
                  <Icon size={23} strokeWidth={2} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[15.5px] font-extrabold text-[#15111E] leading-snug">
                    {app.name}
                  </h3>
                  <p className="text-[12px] text-[#6A6277] leading-[1.45] mt-0.5 line-clamp-2">
                    {app.description}
                  </p>
                </div>
              </div>

              <div className="mt-5">
                {app.url ? (
                  <a
                    href={safeHref(app.url)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-1.5 text-[12px] font-semibold transition-all bg-white text-[#1E172B] border border-[#DCD2EA] hover:border-[#7016D4] hover:text-[#7016D4]"
                  >
                    Open App
                    <ArrowUpRight size={13} />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenQuote(app.quoteOption || app.name)}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-1.5 text-[12px] font-semibold transition-all cursor-pointer ${
                      app.status === "Coming Soon"
                        ? "bg-[#F3EFF8] text-[#5B5269] border border-[#E6DFEF] hover:bg-[#EAE2F5]"
                        : "bg-white text-[#1E172B] border border-[#DCD2EA] hover:border-[#7016D4] hover:text-[#7016D4]"
                    }`}
                  >
                    {app.status === "Coming Soon" ? "Coming Soon" : app.ctaLabel}
                    {app.status !== "Coming Soon" && <ArrowUpRight size={13} />}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
