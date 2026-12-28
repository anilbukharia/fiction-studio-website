"use client";

import React, { useState } from "react";
import {
  Globe,
  Smartphone,
  FolderArchive,
  Sparkles,
  ArrowUpRight,
  Download,
  HardDrive,
  Github,
  ShoppingBag,
  X,
  CheckCircle2,
  ShieldCheck,
  Layers,
} from "lucide-react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { QuoteModal } from "./QuoteModal";
import { useSiteContent } from "../context/SiteContentContext";
import { SourceCodeItem, StoreGroup } from "../data/defaultSiteContent";
import { safeHref } from "@/lib/safeUrl";

type BuyFilter = "All" | StoreGroup;

const GROUP_ORDER: {
  key: StoreGroup;
  title: string;
  subtitle: string;
  icon: React.ElementType;
}[] = [
  {
    key: "Websites",
    title: "Websites",
    subtitle: "Ready-to-host website source codes & templates.",
    icon: Globe,
  },
  {
    key: "Applications",
    title: "Applications",
    subtitle: "Mobile & web utility app source codes.",
    icon: Smartphone,
  },
  {
    key: "Project Files",
    title: "Project Files",
    subtitle: "Editable studio project files grouped by software.",
    icon: FolderArchive,
  },
  {
    key: "Prompts",
    title: "Prompts",
    subtitle: "Tested AI photo & video prompt packs ready to copy.",
    icon: Sparkles,
  },
];

function ProductCard({
  item,
  onBuy,
}: {
  item: SourceCodeItem;
  onBuy: (item: SourceCodeItem) => void;
}) {
  const isDirect = item.accessMode === "direct" && Boolean(item.downloadUrl);

  return (
    <div className="bg-white border border-[#EBE4F4] rounded-[22px] overflow-hidden card-shadow card-shadow-hover flex flex-col justify-between">
      <div>
        <div className="relative aspect-[16/9] bg-[#181124] overflow-hidden">
          <img
            src={item.image}
            alt={item.title}
            className={`w-full h-full object-cover ${
              item.image.includes("warrior") || item.image.includes("photo")
                ? "object-top"
                : "object-center"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          {item.software && (
            <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#7016D4]/90 backdrop-blur-sm text-white text-[10.5px] font-bold">
              <Layers size={11} />
              {item.software}
            </span>
          )}
          <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/92 text-[#1D162B] text-[10.5px] font-bold">
            {item.deliveryType === "GitHub" ? (
              <Github size={12} />
            ) : (
              <HardDrive size={12} />
            )}
            {item.deliveryType}
          </span>
        </div>

        <div className="p-5">
          <h3 className="text-[16.5px] font-extrabold text-[#15111E] leading-snug">
            {item.title}
          </h3>
          <p className="text-[12.5px] text-[#665E73] leading-[1.55] mt-1.5">
            {item.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mt-3">
            {item.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#F5EFFC] text-[#6414C2]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="px-5 pb-5 pt-3 border-t border-[#F2EDF8] flex items-center justify-between gap-2">
        <div className="flex items-baseline gap-2">
          <span className="text-[21px] font-extrabold text-[#15111E] tracking-[-0.02em]">
            {item.price}
          </span>
          {item.originalPrice && (
            <span className="text-[12px] text-[#9A91AA] line-through font-medium">
              {item.originalPrice}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {item.demoUrl && (
            <a
              href={safeHref(item.demoUrl)}
              target="_blank"
              rel="noreferrer"
              className="btn-outline px-3 py-2 rounded-full text-[12px] font-semibold text-[#1E172B] inline-flex items-center gap-1"
            >
              Demo
              <ArrowUpRight size={13} />
            </a>
          )}
          {isDirect ? (
            <a
              href={safeHref(item.downloadUrl)}
              target="_blank"
              rel="noreferrer"
              className="btn-purple px-4 py-2 rounded-full text-[12px] font-semibold text-white inline-flex items-center gap-1.5"
            >
              <Download size={13} />
              Download
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onBuy(item)}
              className="btn-purple px-4 py-2 rounded-full text-[12px] font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ShoppingBag size={13} />
              Buy Now
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function BuyStorePageClient() {
  const { content, addInquiry } = useSiteContent();
  const waDigits = content.brand.whatsapp.replace(/\D/g, "") || "7008136191";
  const [filter, setFilter] = useState<BuyFilter>("All");
  const [softwareFilter, setSoftwareFilter] = useState<string>("All");
  const [selectedItem, setSelectedItem] = useState<SourceCodeItem | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);

  const visibleGroups =
    filter === "All"
      ? GROUP_ORDER
      : GROUP_ORDER.filter((g) => g.key === filter);

  const allProjectFiles = content.sourceCodes.filter(
    (i) => i.category === "Project Files"
  );
  const softwareNames = Array.from(
    new Set(
      allProjectFiles.map((i) => i.software?.trim() || "General")
    )
  );

  const buildOrderWhatsApp = (item: SourceCodeItem) => {
    const text = [
      `Hi Anil, I want to buy from Fiction Studio Store:`,
      "",
      `Product: ${item.title}`,
      `Group: ${item.category}${item.software ? ` (${item.software})` : ""}`,
      `Price: ${item.price}`,
      `Delivery: ${item.deliveryType}`,
      "",
      `Please share payment details so I can receive the Google Drive / GitHub link.`,
    ].join("\n");
    return `https://wa.me/91${waDigits}?text=${encodeURIComponent(text)}`;
  };

  const handleBuyClick = (item: SourceCodeItem) => {
    setSelectedItem(item);
    addInquiry({
      name: "Store Buyer",
      contact: content.brand.whatsapp,
      subject: `Buy: ${item.title}`,
      message: `Interested in ${item.title} (${item.price}) under ${item.category}.`,
      source: "Quote Modal",
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader onOpenQuote={() => setQuoteOpen(true)} activePage="source-code" />

      <main className="flex-1">
        {/* Hero Banner */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#FAF7FE] via-white to-[#F2E8FF] border-b border-[#EFEAF7]">
          <div
            className="hidden md:flex flex-col justify-center gap-2.5 absolute right-8 lg:right-14 top-1/2 -translate-y-1/2 w-[310px] lg:w-[340px] rounded-[24px] bg-[#160D2A] border border-white/20 shadow-[0_24px_60px_rgba(68,18,128,0.28)] p-5 pointer-events-none"
            aria-hidden="true"
          >
            <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#C084FC]">
              Digital Store Groups
            </p>
            <div className="grid grid-cols-2 gap-2 text-white text-[12px] font-semibold">
              <span className="rounded-xl bg-white/10 px-3 py-2">🌐 Websites</span>
              <span className="rounded-xl bg-white/10 px-3 py-2">📱 Applications</span>
              <span className="rounded-xl bg-white/10 px-3 py-2">🎞️ Project Files</span>
              <span className="rounded-xl bg-white/10 px-3 py-2">✨ AI Prompts</span>
            </div>
            <p className="text-[11px] text-white/65 mt-1">
              Instant Google Drive / GitHub delivery after payment.
            </p>
          </div>

          <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-7 lg:px-10 py-10 sm:py-12 lg:py-14">
            <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-[#5F5570] uppercase mb-2.5">
              <span className="w-5 h-[2px] bg-[#7016D4] rounded-full" aria-hidden="true" />
              Fiction Studio Store
            </p>
            <h1 className="text-[36px] sm:text-[46px] lg:text-[52px] font-extrabold tracking-[-0.035em] text-[#15111E] leading-[1.04]">
              Buy{" "}
              <span className="bg-gradient-to-r from-[#8E2BFF] via-[#7016D4] to-[#560EB0] bg-clip-text text-transparent">
                Digital Assets
              </span>
            </h1>
            <p className="mt-3 text-[14px] sm:text-[15px] text-[#5C536B] max-w-[540px] leading-relaxed">
              Websites, Applications, software-wise <strong>Project Files</strong>, and
              tested <strong>AI Prompts</strong> — receive your Google Drive or GitHub
              link right after payment on WhatsApp.
            </p>

            {/* Group Filter Pills */}
            <div className="mt-7 flex flex-wrap items-center gap-2">
              {(["All", "Websites", "Applications", "Project Files", "Prompts"] as BuyFilter[]).map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setFilter(tab);
                      setSoftwareFilter("All");
                    }}
                    className={`whitespace-nowrap px-4 py-2 rounded-full text-[12.5px] font-semibold transition-all cursor-pointer ${
                      filter === tab
                        ? "btn-purple text-white"
                        : "bg-white text-[#2F273E] border border-[#E3D9F0] hover:border-[#B68CE6] hover:text-[#7016D4]"
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>
          </div>
        </section>

        {/* Grouped Sections */}
        <div className="max-w-[1240px] mx-auto px-5 sm:px-7 lg:px-10 py-10 lg:py-12 space-y-14">
          {visibleGroups.map((group) => {
            const Icon = group.icon;
            const groupItems = content.sourceCodes.filter(
              (item) => item.category === group.key
            );
            if (groupItems.length === 0) return null;

            // Special software-grouped rendering for Project Files!
            if (group.key === "Project Files") {
              const activeSoftwares =
                softwareFilter === "All"
                  ? softwareNames
                  : softwareNames.filter((s) => s === softwareFilter);

              return (
                <section key={group.key} id="project-files">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                    <div className="flex items-start gap-3">
                      <span className="w-9 h-9 rounded-xl bg-[#F2E9FF] text-[#7016D4] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon size={19} strokeWidth={2.2} />
                      </span>
                      <div>
                        <h2 className="text-[24px] sm:text-[28px] font-extrabold text-[#15111E] tracking-[-0.025em] leading-tight">
                          {group.title}
                        </h2>
                        <p className="text-[13px] text-[#6B6378] mt-0.5">
                          {group.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Software Sub-filter Pills */}
                    <div className="flex flex-wrap gap-1.5">
                      {["All", ...softwareNames].map((sw) => (
                        <button
                          key={sw}
                          type="button"
                          onClick={() => setSoftwareFilter(sw)}
                          className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold cursor-pointer transition-colors ${
                            softwareFilter === sw
                              ? "bg-[#7016D4] text-white"
                              : "bg-[#F5EFFC] text-[#4C3B66] hover:bg-[#EAE0F9]"
                          }`}
                        >
                          {sw}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Software Sub-Groups */}
                  <div className="space-y-8">
                    {activeSoftwares.map((swName) => {
                      const swItems = groupItems.filter(
                        (i) => (i.software?.trim() || "General") === swName
                      );
                      if (swItems.length === 0) return null;
                      return (
                        <div
                          key={swName}
                          className="rounded-[24px] bg-[#FAF7FE] border border-[#ECE4F7] p-5 sm:p-6"
                        >
                          <div className="flex items-center gap-2 mb-4">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#7016D4]" />
                            <h3 className="text-[16px] font-extrabold text-[#1D152C]">
                              {swName}
                            </h3>
                            <span className="text-[11px] font-semibold text-[#7A6F8C] ml-1">
                              ({swItems.length})
                            </span>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                            {swItems.map((item) => (
                              <ProductCard
                                key={item.id}
                                item={item}
                                onBuy={handleBuyClick}
                              />
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            }

            // Standard Group (Websites / Applications / Prompts)
            return (
              <section key={group.key}>
                <div className="flex items-start gap-3 mb-6">
                  <span className="w-9 h-9 rounded-xl bg-[#F2E9FF] text-[#7016D4] flex items-center justify-center shrink-0 mt-0.5">
                    <Icon size={19} strokeWidth={2.2} />
                  </span>
                  <div>
                    <h2 className="text-[24px] sm:text-[28px] font-extrabold text-[#15111E] tracking-[-0.025em] leading-tight">
                      {group.title}
                    </h2>
                    <p className="text-[13px] text-[#6B6378] mt-0.5">
                      {group.subtitle}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {groupItems.map((item) => (
                    <ProductCard
                      key={item.id}
                      item={item}
                      onBuy={handleBuyClick}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </main>

      {/* Buy Now Payment Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#120A1E]/75 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-md bg-white rounded-[26px] p-6 sm:p-7 shadow-[0_30px_80px_rgba(12,4,28,0.45)] relative animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close modal"
              className="absolute right-5 top-5 w-9 h-9 rounded-full bg-[#F5EFFC] text-[#352C44] flex items-center justify-center hover:bg-[#E7D8FA] cursor-pointer"
            >
              <X size={18} />
            </button>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3E9FF] text-[#7016D4] text-[11px] font-bold">
              <ShieldCheck size={13} />
              {selectedItem.category}
              {selectedItem.software ? ` · ${selectedItem.software}` : ""}
            </span>
            <h3 className="mt-3 text-[21px] font-extrabold text-[#15111E] leading-snug">
              {selectedItem.title}
            </h3>
            <p className="mt-1 text-[28px] font-extrabold text-[#7016D4]">
              {selectedItem.price}
            </p>

            <div className="mt-4 rounded-2xl bg-[#FAF7FE] border border-[#EAE0F6] p-4 space-y-2 text-[12.5px] text-[#4C4458]">
              <p className="flex items-start gap-2">
                <CheckCircle2 size={15} className="text-[#16A34A] shrink-0 mt-0.5" />
                <span>
                  Click below to open WhatsApp (<strong>{content.brand.whatsapp}</strong>)
                  for instant payment details (UPI / QR).
                </span>
              </p>
              <p className="flex items-start gap-2">
                <CheckCircle2 size={15} className="text-[#16A34A] shrink-0 mt-0.5" />
                <span>
                  After payment confirmation, receive your{" "}
                  <strong>{selectedItem.deliveryType}</strong> access link immediately.
                </span>
              </p>
            </div>

            <a
              href={buildOrderWhatsApp(selectedItem)}
              target="_blank"
              rel="noreferrer"
              className="mt-5 btn-purple w-full text-white text-[14px] font-semibold py-3 rounded-full inline-flex items-center justify-center gap-2"
            >
              Proceed on WhatsApp
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}

      <SiteFooter />
      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </div>
  );
}
