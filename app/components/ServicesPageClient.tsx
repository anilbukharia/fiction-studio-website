"use client";

import React, { useState, useRef } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Image as ImageIcon,
  Play,
  Sparkles,
  Layers,
  Wand2,
  Box,
  Film,
  Home,
  Smartphone,
  Monitor,
  Rocket,
  MessageCircle,
} from "lucide-react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { QuoteModal } from "./QuoteModal";
import { SoftwareUsedSection } from "./SoftwareUsedSection";
import { useSiteContent } from "../context/SiteContentContext";
import { ServiceCatalogItem } from "../data/defaultSiteContent";

const CATALOG_ICONS = {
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

export function ServicesPageClient() {
  const { content } = useSiteContent();
  const SERVICE_CATALOG = content.servicesCatalog;
  const PRICING_PACKAGES = content.pricingPackages;
  const waDigits = content.brand.whatsapp.replace(/\D/g, "") || "7008136191";

  const [activeTabId, setActiveTabId] = useState<string>("vfx");
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteService, setQuoteService] = useState<string | undefined>(undefined);
  const pricingRef = useRef<HTMLElement>(null);

  const handleOpenQuote = (serviceOption?: string) => {
    setQuoteService(serviceOption);
    setQuoteOpen(true);
  };

  const handleJumpToPricing = (serviceId: string) => {
    setActiveTabId(serviceId);
    pricingRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const activeService =
    SERVICE_CATALOG.find((s) => s.id === activeTabId) || SERVICE_CATALOG[0];
  const activeTiers =
    PRICING_PACKAGES[activeService?.id] || PRICING_PACKAGES.vfx || [];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader onOpenQuote={handleOpenQuote} activePage="services" />

      <main className="flex-1">
        {/* Hero Header Band */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#FAF7FE] via-[#FFFFFF] to-[#F3EAFF] border-b border-[#EFEAF7]">
          {/* Subtle glowing right-side studio visual */}
          <div
            className="hidden md:block absolute right-0 top-0 bottom-0 w-[48%] lg:w-[44%] pointer-events-none"
            aria-hidden="true"
          >
            <img
              src="/images/services-banner.jpg"
              alt=""
              className="w-full h-full object-cover object-center opacity-90"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, #FFFFFF 0%, rgba(250,247,254,0.86) 24%, rgba(112,22,212,0.18) 65%, rgba(64,12,126,0.28) 100%)",
              }}
            />
          </div>

          <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-7 lg:px-10 py-10 sm:py-12 lg:py-14">
            <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-[#5F5570] uppercase mb-2.5">
              <span className="w-5 h-[2px] bg-[#7016D4] rounded-full" aria-hidden="true" />
              Our Services
            </p>
            <h1 className="text-[32px] sm:text-[42px] lg:text-[48px] font-extrabold tracking-[-0.035em] text-[#15111E] leading-[1.06] max-w-[680px]">
              Creative{" "}
              <span className="bg-gradient-to-r from-[#8E2BFF] via-[#7016D4] to-[#560EB0] bg-clip-text text-transparent">
                Services &amp; Pricing
              </span>
            </h1>
            <p className="mt-3 text-[14px] sm:text-[15px] text-[#5C536B] max-w-[540px] leading-relaxed">
              A complete range of creative and digital services for your personal,
              business and brand needs.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  pricingRef.current?.scrollIntoView({ behavior: "smooth" })
                }
                className="btn-purple text-white text-[13px] font-semibold px-5 py-2.5 rounded-full inline-flex items-center gap-1.5 cursor-pointer"
              >
                Explore Packages
                <ArrowRight size={14} />
              </button>
              <button
                type="button"
                onClick={() => handleOpenQuote()}
                className="btn-outline text-[#1D1629] text-[13px] font-semibold px-5 py-2.5 rounded-full inline-flex items-center gap-1.5 cursor-pointer"
              >
                Get Custom Quote
                <ArrowUpRight size={14} />
              </button>
            </div>
          </div>
        </section>

        {/* 10 Services Organized Grid (5x2 on desktop matching reference) */}
        <section className="max-w-[1240px] mx-auto px-5 sm:px-7 lg:px-10 pt-10 pb-10 lg:pt-12 lg:pb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {SERVICE_CATALOG.map((service: ServiceCatalogItem) => {
              const Icon = CATALOG_ICONS[service.iconName];
              return (
                <div
                  key={service.id}
                  className="group bg-white border border-[#EBE4F4] rounded-[20px] overflow-hidden card-shadow card-shadow-hover flex flex-col justify-between"
                >
                  {/* Top Photo Thumbnail + Optional Software Badge */}
                  <div>
                    <div className="relative aspect-[16/10] bg-[#1A1326] overflow-hidden">
                      {service.id === "animation" ? (
                        <div className="absolute inset-0 grid grid-cols-2">
                          {/* Left 2D Flat Vector Panel */}
                          <div className="relative bg-gradient-to-br from-[#C6F6D5] via-[#86EFAC] to-[#4ADE80] flex flex-col items-center justify-center border-r border-white/70">
                            <svg width="62" height="62" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                              <circle cx="32" cy="28" r="16" fill="#FCD34D" stroke="#1E293B" strokeWidth="2.5" />
                              <path d="M18 24C18 14 26 10 34 10C43 10 47 16 46 24C42 18 25 18 18 24Z" fill="#451A03" stroke="#1E293B" strokeWidth="2" />
                              <circle cx="26" cy="28" r="2.2" fill="#1E293B" />
                              <circle cx="38" cy="28" r="2.2" fill="#1E293B" />
                              <path d="M26 35C29 38.5 35 38.5 38 35" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
                              <path d="M19 52C19 44 25 41 32 41C39 41 45 44 45 52" fill="#3B82F6" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
                            </svg>
                            <span className="mt-1 px-2 py-0.5 rounded bg-[#152218]/80 text-white text-[9.5px] font-extrabold tracking-wide">
                              2D
                            </span>
                          </div>
                          {/* Right 3D Glossy CGI Panel */}
                          <div className="relative bg-gradient-to-br from-[#3B1872] via-[#221048] to-[#0E0720] flex flex-col items-center justify-center overflow-hidden">
                            <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-[#A855F7]/50 blur-xl" />
                            <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FDE68A] via-[#F59E0B] to-[#EA580C] shadow-[0_10px_22px_rgba(245,158,11,0.45),inset_0_2px_4px_rgba(255,255,255,0.65)] rotate-6 flex items-center justify-center">
                              <div className="w-6 h-6 rounded-lg bg-white/30 backdrop-blur-sm border border-white/50 rotate-12" />
                            </div>
                            <span className="mt-2.5 px-2 py-0.5 rounded bg-black/55 border border-white/25 text-[#E9D5FF] text-[9.5px] font-extrabold tracking-wide">
                              3D
                            </span>
                          </div>
                        </div>
                      ) : service.id === "vfx" ? (
                        <>
                          <img
                            src={service.image}
                            alt={service.title}
                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          />
                          {/* Left subtle green-screen chroma breakdown overlay */}
                          <div
                            className="absolute inset-y-0 left-0 w-[44%] bg-[#16A34A]/45 mix-blend-color border-r-[2px] border-white/90 pointer-events-none"
                            aria-hidden="true"
                          />
                        </>
                      ) : (
                        <img
                          src={service.image}
                          alt={service.title}
                          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                            service.id === "ai-videography"
                              ? "object-[72%_center]"
                              : service.id === "photo-editing"
                                ? "object-top"
                                : "object-center"
                          }`}
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
                      {service.badgeText && service.id !== "animation" && (
                        <span
                          className={`absolute right-2.5 bottom-2.5 px-2 py-0.5 rounded-md border text-[11px] font-extrabold tracking-tight shadow-md backdrop-blur-sm ${service.badgeColor}`}
                        >
                          {service.badgeText}
                        </span>
                      )}
                    </div>

                    {/* Icon + Title + Checkmark List */}
                    <div className="px-4 pt-4 pb-3">
                      <div className="flex items-center gap-2.5 mb-3">
                        <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#9C3CFF] to-[#6511C4] text-white flex items-center justify-center shrink-0 shadow-[0_6px_14px_rgba(112,22,212,0.28)]">
                          <Icon size={16} strokeWidth={2.2} />
                        </span>
                        <h2 className="text-[15px] font-extrabold text-[#15111E] leading-tight">
                          {service.title}
                        </h2>
                      </div>

                      <ul className="space-y-1.5">
                        {service.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-[12px] text-[#3F384D] leading-[1.35] font-medium"
                          >
                            <Check
                              size={13}
                              strokeWidth={2.8}
                              className="text-[#7C1EE6] shrink-0 mt-0.5"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Bottom Starting Price + Jump Arrow */}
                  <div className="px-4 pb-4 pt-2 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="text-[10.5px] font-semibold text-[#6F667E] bg-[#F5F0FC] border border-[#EAE1F7] rounded-full px-2 py-0.5 whitespace-nowrap">
                        From
                      </span>
                      <span className="text-[15px] font-extrabold text-[#6712C9] tracking-[-0.02em] whitespace-nowrap">
                        {service.startingPrice}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleJumpToPricing(service.id)}
                      aria-label={`View ${service.title} packages`}
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-[#9C3CFF] to-[#6A14CC] text-white flex items-center justify-center shadow-[0_6px_14px_rgba(112,22,212,0.3)] hover:scale-110 transition-transform shrink-0 cursor-pointer"
                    >
                      <ArrowRight size={14} strokeWidth={2.5} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Software Used Section directly ABOVE Packages & Rates */}
        <SoftwareUsedSection />

        {/* Interactive Packages & Rates Pricing Chart */}
        <section
          id="pricing"
          ref={pricingRef}
          className="scroll-mt-24 bg-gradient-to-b from-[#FAF7FE] via-white to-white border-t border-[#F0EAF7] py-14 lg:py-16"
        >
          <div className="max-w-[1240px] mx-auto px-5 sm:px-7 lg:px-10">
            <div className="text-center max-w-2xl mx-auto">
              <p className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.18em] text-[#7016D4] uppercase">
                <span className="w-6 h-px bg-[#C7A6F0]" aria-hidden="true" />
                Transparent Pricing
                <span className="w-6 h-px bg-[#C7A6F0]" aria-hidden="true" />
              </p>
              <h2 className="mt-2.5 text-[32px] sm:text-[40px] font-extrabold tracking-[-0.03em] text-[#15111E] leading-tight">
                Packages &amp; Rates
              </h2>
              <p className="mt-2 text-[14px] text-[#665E73]">
                Transparent starting INR (₹) packages across all 10 services. Custom
                quotes available on request.
              </p>
            </div>

            {/* Category Selector Pills (All 10 services) */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
              {SERVICE_CATALOG.map((service) => {
                const isActive = activeTabId === service.id;
                return (
                  <button
                    type="button"
                    key={service.id}
                    onClick={() => setActiveTabId(service.id)}
                    className={`whitespace-nowrap px-4 py-2 rounded-full text-[12.5px] font-semibold transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "btn-purple text-white"
                        : "bg-white text-[#302840] border border-[#E3D9F0] hover:border-[#B68CE6] hover:text-[#7016D4]"
                    }`}
                  >
                    {service.tabLabel}
                  </button>
                );
              })}
            </div>

            {/* 3-Column Pricing Tiers */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {activeTiers.map((tier) => (
                <div
                  key={`${activeTabId}-${tier.name}`}
                  className={`relative rounded-[24px] bg-white p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                    tier.popular
                      ? "border-2 border-[#7016D4] shadow-[0_24px_56px_rgba(112,22,212,0.16)] md:-translate-y-2"
                      : "border border-[#EBE4F4] card-shadow hover:border-[#CEB5ED]"
                  }`}
                >
                  {tier.popular && (
                    <span className="absolute -top-3.5 right-6 btn-purple text-white text-[10.5px] font-extrabold tracking-[0.1em] uppercase px-3.5 py-1 rounded-full">
                      Popular
                    </span>
                  )}

                  <div>
                    <h3 className="text-[16px] font-extrabold text-[#15111E]">
                      {tier.name}
                    </h3>
                    <p className="mt-3 text-[34px] sm:text-[38px] font-extrabold text-[#15111E] tracking-[-0.03em] leading-none">
                      {tier.price}
                    </p>
                    <p className="mt-2 text-[12.5px] font-medium text-[#6C637A]">
                      {tier.subtitle}
                    </p>

                    <div className="h-px bg-[#F0EAF7] my-6" />

                    <ul className="space-y-3">
                      {tier.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-[13.5px] text-[#352E42] font-medium"
                        >
                          <Check
                            size={16}
                            strokeWidth={2.5}
                            className="text-[#7016D4] shrink-0 mt-0.5"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenQuote(activeService.quoteOption)}
                    className={`mt-8 w-full py-3.5 rounded-full text-[13.5px] font-bold transition-all cursor-pointer ${
                      tier.popular
                        ? "btn-purple text-white"
                        : "bg-[#F7F3FC] text-[#1D162B] border border-[#E7DCF7] hover:bg-[#EFE5FC] hover:text-[#6A14CC]"
                    }`}
                  >
                    Get Quote
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Custom Project Banner */}
        <section className="max-w-[1240px] mx-auto px-5 sm:px-7 lg:px-10 pt-2 pb-12 lg:pb-14">
          <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-r from-[#2D105A] via-[#451387] to-[#260D4B] px-6 py-7 sm:px-9 sm:py-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-[0_22px_50px_rgba(46,16,86,0.24)]">
            <div
              className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-[#A84FFF]/25 blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative z-10 flex items-center gap-4">
              <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#A64DFF] to-[#7016D4] text-white flex items-center justify-center shrink-0 shadow-[0_10px_24px_rgba(166,77,255,0.4)]">
                <Rocket size={23} strokeWidth={2} />
              </span>
              <div>
                <h2 className="text-[22px] sm:text-[26px] font-extrabold text-white leading-tight tracking-[-0.02em]">
                  Have a Custom Project?
                </h2>
                <p className="text-[13.5px] text-white/80 mt-1">
                  Let&apos;s discuss your idea and create something amazing together.
                </p>
              </div>
            </div>

            <div className="relative z-10 flex flex-wrap items-center gap-3 w-full lg:w-auto">
              <button
                type="button"
                onClick={() => handleOpenQuote()}
                className="btn-purple text-white text-[13.5px] font-semibold px-6 py-3 rounded-full inline-flex items-center justify-center gap-1.5 flex-1 sm:flex-none cursor-pointer"
              >
                Get a Quote
                <ArrowUpRight size={15} />
              </button>
              <a
                href={`https://wa.me/91${waDigits}?text=Hi%20Anil%2C%20I%20have%20a%20custom%20project%20inquiry%20for%20Fiction%20Studio.`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/40 bg-white/10 backdrop-blur-md text-white text-[13.5px] font-semibold hover:bg-white/20 transition-colors flex-1 sm:flex-none"
              >
                <MessageCircle size={16} />
                WhatsApp Us
              </a>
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
