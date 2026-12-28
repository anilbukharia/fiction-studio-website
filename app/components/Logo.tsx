import React from "react";

interface LogoProps {
  size?: "sm" | "md";
}

export function Logo({ size = "md" }: LogoProps) {
  const iconSize = size === "sm" ? 30 : 34;

  return (
    <a
      href="#home"
      className="inline-flex items-center gap-2.5 group focus:outline-none"
      aria-label="Fiction Studio Home"
    >
      {/* Custom geometric slanted F. logo mark matching the brand identity */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 42 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-200 group-hover:scale-105"
      >
        <defs>
          <linearGradient id="fsLogoGrad" x1="2" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9B38FF" />
            <stop offset="58%" stopColor="#6F14D4" />
            <stop offset="100%" stopColor="#4B0B98" />
          </linearGradient>
        </defs>
        <path
          d="M10.5 6H34.5L32.1 13.4H17.3L15.6 18.8H28.3L26 26H13.3L9.3 36H1.5L10.5 6Z"
          fill="url(#fsLogoGrad)"
        />
        <circle cx="31.5" cy="31.5" r="4.3" fill="url(#fsLogoGrad)" />
      </svg>

      <span className="flex flex-col leading-none select-none">
        <span className="text-[16px] font-extrabold tracking-[0.02em] text-[#15111E]">
          FICTION
        </span>
        <span className="text-[11px] font-semibold tracking-[0.18em] text-[#352E42] mt-0.5">
          STUDIO
        </span>
      </span>
    </a>
  );
}
