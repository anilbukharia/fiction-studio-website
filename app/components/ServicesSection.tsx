"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Box,
  Film,
  Home,
  Image as ImageIcon,
  Layers,
  Monitor,
  Play,
  Smartphone,
  Sparkles,
  Wand2,
} from "lucide-react";
import { useSiteContent } from "../context/SiteContentContext";
import {
  DEFAULT_SITE_CONTENT,
  ServiceCatalogItem,
} from "../data/defaultSiteContent";

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

const SERVICE_ICONS = {
  image: ImageIcon,
  play: Play,
  sparkles: Sparkles,
  layers: Layers,
  wand: Wand2,
  box: Box,
  film: Film,
  home: Home,
  smartphone: Smartphone,
  monitor: Monitor,
};

const FEATURED_SERVICE_ORDER = [
  "vfx",
  "video-editing",
  "ai-videography",
  "home-design",
  "app-development",
  "website-development",
];

const SCRIM_BY_SERVICE_ID: Record<string, string> = {
  vfx: "service-scrim",
  "video-editing": "service-scrim-edit",
  "ai-videography": "service-scrim-ai",
  "home-design": "service-scrim-home",
  "app-development": "service-scrim-ai",
  "website-development": "service-scrim",
};

function selectFeaturedServices(catalog: ServiceCatalogItem[]): ServiceCatalogItem[] {
  const ordered: ServiceCatalogItem[] = [];
  const seen = new Set<string>();

  for (const id of FEATURED_SERVICE_ORDER) {
    const match = catalog.find((item) => item.id === id);
    if (match) {
      ordered.push(match);
      seen.add(match.id);
    }
  }

  for (const item of catalog) {
    if (ordered.length >= 6) break;
    if (!seen.has(item.id)) {
      ordered.push(item);
      seen.add(item.id);
    }
  }

  return ordered.slice(0, 6);
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const { content } = useSiteContent();
  const sourceCatalog =
    content.servicesCatalog && content.servicesCatalog.length > 0
      ? content.servicesCatalog
      : DEFAULT_SITE_CONTENT.servicesCatalog;

  const featuredServices = selectFeaturedServices(sourceCatalog);

  return (
    <section
      id="services"
      className="max-w-[1240px] mx-auto px-5 sm:px-7 lg:px-10 pt-12 pb-12 lg:pt-16 lg:pb-14"
    >
      {/* Heading Row */}
      <div className="flex items-end justify-between gap-4 mb-6 lg:mb-8">
        <div>
          <p className="hidden lg:inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-[#5F5570] uppercase mb-2">
            <span className="w-5 h-[2px] bg-[#7016D4] rounded-full" aria-hidden="true" />
            My Services
          </p>
          <h2 className="text-[26px] sm:text-[32px] lg:text-[36px] font-extrabold tracking-[-0.03em] text-[#15111E] leading-tight">
            Creative Services
          </h2>
          <p className="hidden lg:block text-[14px] text-[#665E73] mt-1.5">
            End-to-end creative and digital solutions for your ideas.
          </p>
        </div>

        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-[12.5px] lg:text-[13px] font-semibold text-[#1E172B] lg:btn-outline lg:px-5 lg:py-2.5 lg:rounded-full hover:text-[#7016D4] transition-colors shrink-0"
        >
          <span className="lg:hidden">View All</span>
          <span className="hidden lg:inline">View All Services &amp; Pricing</span>
          <ArrowRight size={14} strokeWidth={2.2} />
        </Link>
      </div>

      {/* Desktop/Tablet: 6-column tall vertical cinematic poster cards */}
      <div className="hidden sm:grid sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {featuredServices.map((service) => {
          const Icon = SERVICE_ICONS[service.iconName] || Sparkles;
          const scrimClass = SCRIM_BY_SERVICE_ID[service.id] || "service-scrim";
          const description = service.items.slice(0, 4).join(", ");
          return (
            <button
              type="button"
              key={service.id}
              onClick={() => onSelectService(service.quoteOption || service.title)}
              className="group relative text-left h-[310px] lg:h-[300px] rounded-[20px] overflow-hidden card-shadow card-shadow-hover cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7016D4]"
            >
              {/* Background photo */}
              <img
                src={service.image}
                alt={service.title}
                className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${
                  service.id === "ai-videography"
                    ? "object-[76%_center]"
                    : service.id === "vfx" || service.id === "photo-editing"
                      ? "object-top"
                      : "object-center"
                }`}
              />

              {/* Rich dark/purple bottom scrim */}
              <div className={`absolute inset-0 ${scrimClass}`} />

              {/* Inner overlay content */}
              <div className="relative z-10 h-full flex flex-col justify-end p-4">
                <span className="text-white/95 mb-2.5 inline-flex">
                  <Icon size={26} strokeWidth={1.7} />
                </span>
                <h3 className="text-[15.5px] font-extrabold text-white leading-[1.18] tracking-[-0.015em] line-clamp-2">
                  {service.title}
                </h3>
                {description && (
                  <p className="mt-2 text-[11px] leading-[1.45] text-white/85 font-medium pr-1 line-clamp-3">
                    {description}
                  </p>
                )}

                <div className="mt-3 flex justify-end">
                  <span className="w-7 h-7 rounded-full bg-white/90 text-[#5B14B3] flex items-center justify-center shadow-md transition-transform duration-200 group-hover:translate-x-0.5 group-hover:bg-white">
                    <ArrowRight size={13} strokeWidth={2.5} />
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Mobile: Crisp 3x2 lavender icon tiles matching the mobile reference */}
      <div className="grid sm:hidden grid-cols-3 gap-3">
        {featuredServices.map((service) => {
          const Icon = SERVICE_ICONS[service.iconName] || Sparkles;
          return (
            <button
              type="button"
              key={service.id}
              onClick={() => onSelectService(service.quoteOption || service.title)}
              className="flex flex-col items-center justify-center text-center bg-[#F4EEFF] hover:bg-[#ECE2FF] border border-[#E7DAFF] rounded-2xl px-2 py-4 transition-colors cursor-pointer"
            >
              <span className="text-[#1A1426] mb-2">
                <Icon size={26} strokeWidth={1.7} />
              </span>
              <span className="text-[12.5px] font-bold text-[#1A1426] leading-tight">
                {service.tabLabel || service.title}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
