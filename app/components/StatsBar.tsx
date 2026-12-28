"use client";

import React from "react";
import { Clapperboard, Users, PlayCircle, Layers, CalendarCheck } from "lucide-react";
import { useSiteContent } from "../context/SiteContentContext";

const ICONS = {
  clapperboard: Clapperboard,
  users: Users,
  play: PlayCircle,
  layers: Layers,
  calendar: CalendarCheck,
};

export function StatsBar() {
  const { content } = useSiteContent();
  const { stats } = content;

  return (
    <section
      aria-label="Studio achievements"
      className="relative z-20 max-w-[1240px] mx-auto px-5 sm:px-7 lg:px-10 -mt-1 lg:-mt-4"
    >
      {/* Desktop / Tablet 5-column white card */}
      <div className="hidden md:grid grid-cols-5 bg-white rounded-[20px] border border-[#EDE7F5] card-shadow py-5 px-3">
        {stats.slice(0, 5).map((stat, idx, arr) => {
          const Icon = ICONS[stat.iconName] || Clapperboard;
          return (
            <div
              key={`${stat.label}-${idx}`}
              className={`flex items-center justify-center gap-3.5 px-4 ${
                idx < arr.length - 1 ? "border-r border-[#EFE9F6]" : ""
              }`}
            >
              <span className="w-10 h-10 rounded-xl bg-[#F6F0FE] text-[#6E18D4] flex items-center justify-center shrink-0">
                <Icon size={21} strokeWidth={1.9} />
              </span>
              <div className="min-w-0">
                <p className="text-[20px] lg:text-[22px] font-extrabold text-[#15111E] leading-tight tracking-[-0.02em]">
                  {stat.value}
                </p>
                <p className="text-[11.5px] font-medium text-[#6B6378] truncate mt-0.5">
                  {stat.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile crisp 3-column summary */}
      <div className="grid md:hidden grid-cols-3 bg-white rounded-[20px] border border-[#EDE7F5] card-shadow py-5 px-2 divide-x divide-[#F0EAF7]">
        {stats.slice(0, 3).map((stat, idx) => {
          const Icon = ICONS[stat.iconName] || Clapperboard;
          return (
            <div key={`${stat.label}-${idx}`} className="flex flex-col items-center text-center px-2">
              <span className="text-[#15111E] mb-2">
                <Icon size={24} strokeWidth={1.8} />
              </span>
              <p className="text-[19px] font-extrabold text-[#15111E] leading-none tracking-[-0.02em]">
                {stat.value}
              </p>
              <p className="text-[11.5px] font-medium text-[#5A5268] mt-1.5">
                {stat.mobileLabel}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
