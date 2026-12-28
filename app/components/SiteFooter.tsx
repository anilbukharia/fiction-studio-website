"use client";

import React from "react";
import Link from "next/link";
import { Youtube, Instagram, Facebook, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { useSiteContent } from "../context/SiteContentContext";
import { safeHref } from "@/lib/safeUrl";

export function SiteFooter() {
  const { content } = useSiteContent();
  const { brand, socials } = content;
  const waHref = `https://wa.me/91${brand.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Hi Anil, I would like to discuss a project with Fiction Studio."
  )}`;

  return (
    <footer className="bg-white border-t border-[#EFEAF6]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-7 lg:px-10 pt-10 pb-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-9">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Logo size="sm" />
            <p className="text-[12px] text-[#6B6378] mt-3 leading-relaxed">
              {brand.tagline}
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-[13px] font-bold text-[#15111E] mb-3">Explore</h3>
            <ul className="space-y-2 text-[12.5px] text-[#5F576E]">
              <li>
                <Link href="/" className="hover:text-[#7016D4] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#7016D4] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-[#7016D4] transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/vision" className="hover:text-[#7016D4] transition-colors">
                  Vision
                </Link>
              </li>
              <li>
                <Link href="/services#pricing" className="hover:text-[#7016D4] transition-colors">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-[13px] font-bold text-[#15111E] mb-3">Services</h3>
            <ul className="space-y-2 text-[12.5px] text-[#5F576E]">
              <li>
                <Link href="/services" className="hover:text-[#7016D4] transition-colors">
                  VFX
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#7016D4] transition-colors">
                  Video Editing
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#7016D4] transition-colors">
                  AI Videography
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#7016D4] transition-colors">
                  Home Design
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-[13px] font-bold text-[#15111E] mb-3">Products</h3>
            <ul className="space-y-2 text-[12.5px] text-[#5F576E]">
              <li>
                <Link href="/web-app" className="hover:text-[#7016D4] transition-colors">
                  Web &amp; App
                </Link>
              </li>
              <li>
                <Link href="/web-app" className="hover:text-[#7016D4] transition-colors">
                  Live Websites
                </Link>
              </li>
              <li>
                <Link href="/web-app" className="hover:text-[#7016D4] transition-colors">
                  Applications
                </Link>
              </li>
              <li>
                <Link href="/buy" className="hover:text-[#7016D4] transition-colors">
                  Buy Store
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#7016D4] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-[13px] font-bold text-[#15111E] mb-3">Connect</h3>
            <ul className="space-y-2.5 text-[12.5px] text-[#5F576E]">
              <li>
                <a
                  href={safeHref(socials.youtubeUrl)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap hover:text-[#7016D4] transition-colors"
                >
                  <Youtube size={15} className="text-[#FF0000] shrink-0" />
                  {socials.youtubeLabel}
                </a>
              </li>
              <li>
                <a
                  href={safeHref(socials.igEditingUrl)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap hover:text-[#7016D4] transition-colors"
                >
                  <Instagram size={15} className="text-[#E1306C] shrink-0" />
                  {socials.igEditingLabel}
                </a>
              </li>
              <li>
                <a
                  href={safeHref(socials.igVfxUrl)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap hover:text-[#7016D4] transition-colors"
                >
                  <Instagram size={15} className="text-[#C13584] shrink-0" />
                  {socials.igVfxLabel}
                </a>
              </li>
              <li>
                <a
                  href={safeHref(socials.igHomeUrl)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap hover:text-[#7016D4] transition-colors"
                >
                  <Instagram size={15} className="text-[#833AB4] shrink-0" />
                  {socials.igHomeLabel}
                </a>
              </li>
              <li>
                <a
                  href={safeHref(socials.facebookUrl)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap hover:text-[#7016D4] transition-colors"
                >
                  <Facebook size={15} className="text-[#1877F2] shrink-0" />
                  {socials.facebookLabel}
                </a>
              </li>
              <li>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap hover:text-[#7016D4] transition-colors"
                >
                  <MessageCircle size={15} className="text-[#25D366] shrink-0" />
                  Whatsapp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-5 border-t border-[#F0EAF7] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11.5px] text-[#7A7288]">
          <p className="text-center sm:text-left">{brand.copyrightText}</p>
          <div className="flex items-center gap-5">
            <Link href="/" className="hover:text-[#7016D4] transition-colors">
              Privacy
            </Link>
            <Link href="/" className="hover:text-[#7016D4] transition-colors">
              Terms
            </Link>
            <Link href="/services" className="hover:text-[#7016D4] transition-colors">
              Sitemap
            </Link>
            <Link href="/admin" className="hover:text-[#7016D4] transition-colors font-semibold">
              Admin Panel
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
