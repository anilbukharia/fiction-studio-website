"use client";

import React from "react";
import { Layers } from "lucide-react";
import { useSiteContent } from "../context/SiteContentContext";
import { SoftwareToolItem } from "../data/defaultSiteContent";

function OfficialBrandIcon({ tool }: { tool: SoftwareToolItem }) {
  switch (tool.iconKey) {
    case "blender":
      return (
        <div className="w-[62px] h-[62px] rounded-[16px] bg-white border border-[#ECE4F5] shadow-[0_10px_24px_rgba(24,14,42,0.1)] flex items-center justify-center">
          <svg width="42" height="42" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path
              d="M27.6 10.5L39.5 19.6C46.5 24.9 49.4 33.9 45.7 41.6C42 49.3 33.2 53.2 25.1 50.6C17.8 48.2 13.4 41.2 14.3 33.9L6.5 39.8C5.3 40.7 3.5 40.4 2.6 39.2C1.7 38 2 36.2 3.2 35.3L19.9 22.8L11.7 22.8C10.1 22.8 8.9 21.5 8.9 20C8.9 18.4 10.1 17.2 11.7 17.2L26.9 17.2L24.1 15C22.8 14 22.6 12.2 23.6 10.9C24.6 9.6 26.3 9.5 27.6 10.5Z"
              fill="#EA7600"
            />
            <circle cx="31.5" cy="36.5" r="10.2" fill="#FFFFFF" />
            <circle cx="31.5" cy="36.5" r="6.4" fill="#265787" />
          </svg>
        </div>
      );

    case "iclone":
      return (
        <div className="w-[62px] h-[62px] rounded-[16px] bg-gradient-to-br from-[#131C10] to-[#080C07] border border-[#84CC16]/30 shadow-[0_10px_24px_rgba(24,14,42,0.2)] flex items-center justify-center">
          <svg width="38" height="38" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <rect
              x="24"
              y="5"
              width="26.9"
              height="26.9"
              rx="4.5"
              transform="rotate(45 24 5)"
              stroke="#97D700"
              strokeWidth="4.2"
            />
            <path d="M24 16L31.5 24L24 32L16.5 24L24 16Z" fill="#97D700" />
            <circle cx="24" cy="24" r="2.8" fill="#131C10" />
          </svg>
        </div>
      );

    case "cc":
      return (
        <div className="w-[62px] h-[62px] rounded-[16px] bg-gradient-to-br from-[#141F10] to-[#090D07] border border-[#A3E635]/30 shadow-[0_10px_24px_rgba(24,14,42,0.2)] flex items-center justify-center">
          <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <circle cx="17" cy="16" r="5" stroke="#97D700" strokeWidth="3.2" />
            <path d="M8.5 34C8.5 28.5 12.2 25 17 25C21.8 25 25.5 28.5 25.5 34" stroke="#97D700" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="32.5" cy="18.5" r="4.2" stroke="#D9F99D" strokeWidth="3" />
            <path d="M26 34C26.4 29.8 29 26.8 32.5 26.8C36.3 26.8 39.5 29.8 39.5 34" stroke="#D9F99D" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>
      );

    case "marvelous":
      return (
        <div className="w-[62px] h-[62px] rounded-[16px] bg-gradient-to-br from-[#1C1A16] to-[#0D0B09] border border-[#FACC15]/30 shadow-[0_10px_24px_rgba(24,14,42,0.2)] flex items-center justify-center">
          <svg width="38" height="38" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <path
              d="M9 37V12L24 27L39 12V37"
              stroke="#FFDF00"
              strokeWidth="5.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M9 12L24 21L39 12" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </div>
      );

    case "ae":
      return (
        <div className="w-[62px] h-[62px] rounded-[14px] bg-[#00005B] border-[2.5px] border-[#9999FF]/70 shadow-[0_10px_24px_rgba(0,0,91,0.3)] flex items-center justify-center">
          <span className="font-sans font-extrabold text-[27px] tracking-[-0.04em] text-[#9999FF] leading-none">
            Ae
          </span>
        </div>
      );

    case "pr":
      return (
        <div className="w-[62px] h-[62px] rounded-[14px] bg-[#00005B] border-[2.5px] border-[#9999FF]/70 shadow-[0_10px_24px_rgba(0,0,91,0.3)] flex items-center justify-center">
          <span className="font-sans font-extrabold text-[27px] tracking-[-0.04em] text-[#9999FF] leading-none">
            Pr
          </span>
        </div>
      );

    case "lumion":
      return (
        <div className="w-[62px] h-[62px] rounded-[16px] bg-gradient-to-br from-[#0F4C5C] via-[#1B6B7D] to-[#0A2F3D] shadow-[0_10px_24px_rgba(15,76,92,0.32)] flex items-center justify-center">
          <svg width="36" height="36" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <path
              d="M36 10C22 10 12 20 12 34C12 36 12.2 37.5 12.6 38.8C14 39.2 15.5 39.4 17.5 39.4C31.5 39.4 39 27.5 36 10Z"
              fill="#FFFFFF"
              fillOpacity="0.92"
            />
            <path d="M12.5 38.5C19 29 25 22 35 12" stroke="#0F4C5C" strokeWidth="2.8" strokeLinecap="round" />
          </svg>
        </div>
      );

    case "unreal":
      return (
        <div className="w-[62px] h-[62px] rounded-[16px] bg-[#0B0B0F] shadow-[0_10px_24px_rgba(0,0,0,0.28)] flex items-center justify-center">
          <div className="w-[44px] h-[44px] rounded-full border-[2.5px] border-white flex items-center justify-center">
            <span className="font-serif font-bold text-[26px] text-white leading-none -mt-0.5">
              U
            </span>
          </div>
        </div>
      );

    case "ps":
      return (
        <div className="w-[62px] h-[62px] rounded-[14px] bg-[#001E36] border-[2.5px] border-[#31A8FF]/70 shadow-[0_10px_24px_rgba(0,30,54,0.32)] flex items-center justify-center">
          <span className="font-sans font-extrabold text-[27px] tracking-[-0.04em] text-[#31A8FF] leading-none">
            Ps
          </span>
        </div>
      );

    case "ai":
      return (
        <div className="w-[62px] h-[62px] rounded-[14px] bg-[#330000] border-[2.5px] border-[#FF9A00]/75 shadow-[0_10px_24px_rgba(51,0,0,0.3)] flex items-center justify-center">
          <span className="font-sans font-extrabold text-[27px] tracking-[-0.04em] text-[#FF9A00] leading-none">
            Ai
          </span>
        </div>
      );

    case "davinci":
      return (
        <div className="w-[62px] h-[62px] rounded-[16px] bg-gradient-to-b from-[#232732] to-[#12141A] border border-white/10 shadow-[0_10px_24px_rgba(18,20,26,0.32)] flex items-center justify-center">
          <svg width="42" height="42" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <path d="M24 23C19.5 16.5 19 8.5 24 6C29 8.5 28.5 16.5 24 23Z" fill="#FF3B30" />
            <path d="M23 24.5C15.5 25.5 8.5 29.8 8.5 35C13.5 38 20.5 33 23 24.5Z" fill="#34C759" />
            <path d="M25 24.5C27.5 33 34.5 38 39.5 35C39.5 29.8 32.5 25.5 25 24.5Z" fill="#007AFF" />
            <circle cx="24" cy="24" r="3" fill="#181A22" />
          </svg>
        </div>
      );

    case "aitools":
    default:
      return (
        <div className="w-[62px] h-[62px] rounded-[16px] bg-gradient-to-br from-[#A855F7] via-[#7E22CE] to-[#4C1D95] shadow-[0_10px_24px_rgba(126,34,206,0.35)] flex items-center justify-center">
          <svg width="34" height="34" viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <path
              d="M20 5L22.8 14.2L32 17L22.8 19.8L20 29L17.2 19.8L8 17L17.2 14.2L20 5Z"
              fill="white"
            />
            <path
              d="M31 24L32.4 28.1L36.5 29.5L32.4 30.9L31 35L29.6 30.9L25.5 29.5L29.6 28.1L31 24Z"
              fill="#F3E8FF"
            />
          </svg>
        </div>
      );
  }
}

export function SoftwareUsedSection() {
  const { content } = useSiteContent();

  return (
    <section className="max-w-[1240px] mx-auto px-5 sm:px-7 lg:px-10 pt-4 pb-10 lg:pb-12">
      <div className="rounded-[26px] overflow-hidden border border-[#E9E1F5] bg-white card-shadow">
        <div className="bg-gradient-to-r from-[#5816C7] via-[#7A22E0] to-[#9842F5] px-6 py-5 sm:px-8 sm:py-6 flex items-center gap-4 text-white">
          <span className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-md border border-white/25 flex items-center justify-center shrink-0">
            <Layers size={22} strokeWidth={2} />
          </span>
          <div>
            <h2 className="text-[22px] sm:text-[26px] font-extrabold leading-tight tracking-[-0.02em]">
              Software Used
            </h2>
            <p className="text-[13px] text-white/85 mt-0.5">
              Showcase the tools and technologies used in each project.
            </p>
          </div>
        </div>

        <div className="px-5 py-7 sm:px-9 sm:py-8">
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center px-5 py-1.5 rounded-full bg-white border border-[#D4B8F5] text-[#5B14B8] text-[13px] font-extrabold shadow-[0_6px_18px_rgba(112,22,212,0.08)]">
              Tools &amp; Software
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-6">
            {content.softwareTools.map((tool) => (
              <div
                key={tool.id}
                className="flex flex-col items-center text-center group"
              >
                <div className="transition-transform duration-200 group-hover:-translate-y-1 group-hover:scale-105">
                  <OfficialBrandIcon tool={tool} />
                </div>
                <p className="mt-2.5 text-[12.5px] font-bold text-[#1A1526] leading-snug max-w-[115px]">
                  {tool.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
