"use client";

import React from "react";
import Link from "next/link";
import {
  Globe,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Plane,
  Box,
  Calculator,
  Monitor,
  Smartphone,
  HeartPulse,
} from "lucide-react";
import { useSiteContent } from "../context/SiteContentContext";
import { safeHref } from "@/lib/safeUrl";

const WEBSITE_ICONS = {
  boxes: Boxes,
  plane: Plane,
  cube: Box,
  calculator: Calculator,
  monitor: Monitor,
  smartphone: Smartphone,
  heart: HeartPulse,
};

export function WebsitesSection() {
  const { content } = useSiteContent();
  const sites = content.digitalSolutions.filter((item) => item.kind === "Websites");
  return (
    <section
      id="websites"
      className="max-w-[1240px] mx-auto px-5 sm:px-7 lg:px-10 pt-10 pb-6 lg:pt-12 lg:pb-6"
    >
      {/* Header Row */}
      <div className="flex items-end justify-between gap-4 mb-6">
        <div className="flex items-start gap-3">
          <span className="w-8 h-8 rounded-lg bg-[#F2E9FF] text-[#7016D4] flex items-center justify-center mt-0.5 shrink-0">
            <Globe size={18} strokeWidth={2.2} />
          </span>
          <div>
            <h2 className="text-[22px] sm:text-[26px] font-extrabold tracking-[-0.025em] text-[#15111E] leading-tight">
              Websites
            </h2>
            <p className="text-[13px] text-[#6B6378] mt-1">
              Our digital Websites
            </p>
          </div>
        </div>

        <Link
          href="/web-app"
          className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#1E172B] hover:text-[#7016D4] transition-colors shrink-0"
        >
          View All Websites
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* 4-column website cards matching Applications design */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {sites.slice(0, 4).map((site) => {
          const Icon = WEBSITE_ICONS[site.iconName] || Globe;
          return (
            <div
              key={site.id}
              className="bg-gradient-to-b from-[#FAF8FE] to-white border border-[#ECE6F5] rounded-[20px] p-5 card-shadow card-shadow-hover flex flex-col justify-between"
            >
              <div className="flex items-start gap-3.5">
                <div
                  className={`w-12 h-12 rounded-[14px] bg-gradient-to-br ${site.gradient} text-white flex items-center justify-center shrink-0 shadow-[0_10px_20px_rgba(32,12,56,0.16)]`}
                >
                  <Icon size={23} strokeWidth={2} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[15.5px] font-extrabold text-[#15111E] leading-snug">
                    {site.name}
                  </h3>
                  <p className="text-[12px] text-[#6A6277] leading-[1.45] mt-0.5 line-clamp-2">
                    {site.description}
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <a
                  href={safeHref(site.url)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-1.5 text-[12px] font-semibold transition-all bg-white text-[#1E172B] border border-[#DCD2EA] hover:border-[#7016D4] hover:text-[#7016D4]"
                >
                  Open Website
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
