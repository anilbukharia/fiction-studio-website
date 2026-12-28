import React from "react";
import Link from "next/link";

interface LogoProps {
  size?: "sm" | "md";
}

export function Logo({ size = "md" }: LogoProps) {
  const iconClass = size === "sm" ? "w-8 h-8" : "w-9 h-9";

  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 group focus:outline-none"
      aria-label="Fiction Studio Home"
    >
      <img
        src="/images/logo.png"
        alt="Fiction Studio Logo"
        className={`${iconClass} object-contain mix-blend-multiply shrink-0 transition-transform duration-200 group-hover:scale-105`}
      />

      <span className="flex flex-col leading-none select-none">
        <span className="text-[16px] font-extrabold tracking-[0.02em] text-[#15111E]">
          FICTION
        </span>
        <span className="text-[11px] font-semibold tracking-[0.18em] text-[#352E42] mt-0.5">
          STUDIO
        </span>
      </span>
    </Link>
  );
}
