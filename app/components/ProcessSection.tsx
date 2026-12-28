import React from "react";
import {
  MessageSquareText,
  Layers,
  PlayCircle,
  RefreshCw,
  BadgeCheck,
  ArrowRight,
} from "lucide-react";
import { PROCESS_STEPS } from "../data/studioData";

const STEP_ICONS = {
  message: MessageSquareText,
  layers: Layers,
  play: PlayCircle,
  refresh: RefreshCw,
  check: BadgeCheck,
};

export function ProcessSection() {
  return (
    <section
      id="process"
      className="max-w-[1240px] mx-auto px-5 sm:px-7 lg:px-10 py-10 lg:py-12"
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-8">
        <span className="w-8 h-8 rounded-lg bg-[#F2E9FF] text-[#7016D4] flex items-center justify-center mt-0.5 shrink-0">
          <Layers size={18} strokeWidth={2.2} />
        </span>
        <div>
          <h2 className="text-[22px] sm:text-[26px] font-extrabold tracking-[-0.025em] text-[#15111E] leading-tight">
            My Creative Process
          </h2>
          <p className="text-[13px] text-[#6B6378] mt-1">
            From idea to final delivery — a simple and transparent workflow.
          </p>
        </div>
      </div>

      {/* 5-step connected workflow */}
      <div className="relative bg-gradient-to-b from-[#FAF7FE] to-white border border-[#EFEAF7] rounded-[24px] px-5 py-7 lg:px-8 lg:py-9">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4 items-start">
          {PROCESS_STEPS.map((step, index) => {
            const Icon = STEP_ICONS[step.iconName];
            return (
              <div key={step.number} className="relative flex flex-col items-start">
                <div className="flex items-center w-full mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#F2E8FF] to-[#E7D3FF] border border-white shadow-[0_8px_20px_rgba(112,22,212,0.14)] text-[#6A14CC] flex items-center justify-center shrink-0">
                    <Icon size={21} strokeWidth={1.9} />
                  </div>

                  {/* Connector arrow on desktop */}
                  {index < PROCESS_STEPS.length - 1 && (
                    <div
                      className="hidden lg:flex items-center flex-1 mx-2 text-[#B89ADB]"
                      aria-hidden="true"
                    >
                      <div className="h-px flex-1 bg-gradient-to-r from-[#D5BFEF] to-[#B89ADB]" />
                      <ArrowRight size={13} className="-ml-1" />
                    </div>
                  )}
                </div>

                <div className="flex items-baseline gap-1.5">
                  <span className="text-[20px] font-extrabold text-[#C9B3E5] leading-none tracking-[-0.03em]">
                    {step.number}
                  </span>
                  <h3 className="text-[16px] font-extrabold text-[#15111E] leading-tight">
                    {step.title}
                  </h3>
                </div>
                <p className="text-[12px] text-[#665E73] leading-[1.55] mt-1.5 pr-2">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
