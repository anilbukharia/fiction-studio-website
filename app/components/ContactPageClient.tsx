"use client";

import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Instagram,
  Youtube,
  Facebook,
  ArrowUpRight,
  CheckCircle2,
  Send,
  Loader2,
} from "lucide-react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { QuoteModal } from "./QuoteModal";
import { useSiteContent } from "../context/SiteContentContext";
import { safeHref } from "@/lib/safeUrl";

export function ContactPageClient() {
  const { content, addInquiry } = useSiteContent();
  const { brand, socials } = content;
  const waDigits = brand.whatsapp.replace(/\D/g, "") || "7008136191";

  const [quoteOpen, setQuoteOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitting(true);

    try {
      const result = await addInquiry({
        name: name.trim(),
        contact: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
        source: "Contact Page",
      });

      if (!result.ok) {
        setSubmitError(
          `Could not save your inquiry to the database. Please try again. (${result.error || "Unknown error"})`
        );
        return;
      }

      const text = [
        "Hi Anil, I have a new message from Fiction Studio Contact Page:",
        "",
        `Name: ${name.trim()}`,
        `Email/Phone: ${email.trim()}`,
        `Subject: ${subject.trim()}`,
        `Message: ${message.trim()}`,
      ].join("\n");
      const waUrl = `https://wa.me/91${waDigits}?text=${encodeURIComponent(text)}`;
      setSubmittedUrl(waUrl);
      window.open(waUrl, "_blank", "noopener,noreferrer");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader onOpenQuote={() => setQuoteOpen(true)} activePage="contact" />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-gradient-to-br from-[#FAF7FE] via-white to-[#EFE4FF] py-12 sm:py-16 lg:py-20">
          <div
            className="hidden lg:block absolute -right-24 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-gradient-to-tr from-[#7C1EE6]/30 via-[#A855F7]/22 to-transparent blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-7 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Contact Info */}
              <div className="lg:col-span-5">
                <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-[#5F5570] uppercase mb-2.5">
                  <span className="w-5 h-[2px] bg-[#7016D4] rounded-full" aria-hidden="true" />
                  Get In Touch
                </p>
                <h1 className="text-[36px] sm:text-[46px] font-extrabold tracking-[-0.035em] text-[#15111E] leading-[1.05]">
                  Contact Us
                </h1>
                <p className="mt-3 text-[14.5px] text-[#574E66] leading-relaxed max-w-md">
                  Have a project, idea or collaboration in mind? We&apos;d love to hear
                  from you.
                </p>

                <ul className="mt-8 space-y-4">
                  <li className="flex items-center gap-3.5">
                    <span className="w-10 h-10 rounded-xl bg-[#F3E9FF] text-[#7016D4] flex items-center justify-center shrink-0">
                      <MapPin size={19} strokeWidth={2.2} />
                    </span>
                    <span className="text-[15px] font-bold text-[#15111E]">
                      {brand.location}
                    </span>
                  </li>
                  <li>
                    <a
                      href={`https://wa.me/91${waDigits}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3.5 group"
                    >
                      <span className="w-10 h-10 rounded-xl bg-[#F3E9FF] text-[#7016D4] flex items-center justify-center shrink-0 group-hover:bg-[#7016D4] group-hover:text-white transition-colors">
                        <Phone size={18} strokeWidth={2.2} />
                      </span>
                      <div>
                        <p className="text-[15px] font-bold text-[#15111E] group-hover:text-[#7016D4] transition-colors">
                          {brand.whatsapp}
                        </p>
                        <p className="text-[11.5px] text-[#6B6279]">
                          Call or WhatsApp directly
                        </p>
                      </div>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${brand.email}`}
                      className="flex items-center gap-3.5 group"
                    >
                      <span className="w-10 h-10 rounded-xl bg-[#F3E9FF] text-[#7016D4] flex items-center justify-center shrink-0 group-hover:bg-[#7016D4] group-hover:text-white transition-colors">
                        <Mail size={18} strokeWidth={2.2} />
                      </span>
                      <span className="text-[15px] font-bold text-[#15111E] group-hover:text-[#7016D4] transition-colors break-all">
                        {brand.email}
                      </span>
                    </a>
                  </li>
                </ul>

                <div className="mt-8 pt-6 border-t border-[#E8DFF4]">
                  <p className="text-[11.5px] font-bold tracking-[0.14em] uppercase text-[#6D637D] mb-3.5">
                    Social Profiles
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={safeHref(socials.igEditingUrl)}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2.5 bg-white border border-[#EAE0F6] hover:border-[#C09AE8] rounded-xl px-3.5 py-2.5 text-[13px] font-semibold text-[#1D162B] transition-colors"
                    >
                      <Instagram size={16} className="text-[#E1306C] shrink-0" />
                      <span className="truncate">{socials.igEditingLabel}</span>
                    </a>
                    <a
                      href={safeHref(socials.igVfxUrl)}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2.5 bg-white border border-[#EAE0F6] hover:border-[#C09AE8] rounded-xl px-3.5 py-2.5 text-[13px] font-semibold text-[#1D162B] transition-colors"
                    >
                      <Instagram size={16} className="text-[#C13584] shrink-0" />
                      <span className="truncate">{socials.igVfxLabel}</span>
                    </a>
                    <a
                      href={safeHref(socials.igHomeUrl)}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2.5 bg-white border border-[#EAE0F6] hover:border-[#C09AE8] rounded-xl px-3.5 py-2.5 text-[13px] font-semibold text-[#1D162B] transition-colors"
                    >
                      <Instagram size={16} className="text-[#833AB4] shrink-0" />
                      <span className="truncate">{socials.igHomeLabel}</span>
                    </a>
                    <a
                      href={safeHref(socials.youtubeUrl)}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2.5 bg-white border border-[#EAE0F6] hover:border-[#C09AE8] rounded-xl px-3.5 py-2.5 text-[13px] font-semibold text-[#1D162B] transition-colors"
                    >
                      <Youtube size={16} className="text-[#FF0000] shrink-0" />
                      <span className="truncate">{socials.youtubeLabel}</span>
                    </a>
                    <a
                      href={safeHref(socials.facebookUrl)}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2.5 bg-white border border-[#EAE0F6] hover:border-[#C09AE8] rounded-xl px-3.5 py-2.5 text-[13px] font-semibold text-[#1D162B] transition-colors sm:col-span-2"
                    >
                      <Facebook size={16} className="text-[#1877F2] shrink-0" />
                      <span>{socials.facebookLabel}</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Send a Message Card */}
              <div className="lg:col-span-6 lg:col-start-7">
                <div className="bg-white/95 backdrop-blur-md border border-[#EAE0F6] rounded-[28px] p-6 sm:p-8 shadow-[0_24px_60px_rgba(48,18,88,0.12)]">
                  {!submittedUrl ? (
                    <>
                      <h2 className="text-[22px] sm:text-[24px] font-extrabold text-[#15111E] tracking-[-0.02em]">
                        Send a Message
                      </h2>
                      <p className="text-[13px] text-[#665E73] mt-1">
                        Your message opens directly on WhatsApp ({brand.whatsapp}).
                      </p>

                      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          <input
                            required
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your Name"
                            className="w-full rounded-xl border border-[#DFD6EC] px-4 py-3 text-[13.5px] focus:outline-none focus:border-[#7016D4] focus:ring-2 focus:ring-[#7016D4]/15"
                          />
                          <input
                            required
                            type="text"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Email Address or Phone"
                            className="w-full rounded-xl border border-[#DFD6EC] px-4 py-3 text-[13.5px] focus:outline-none focus:border-[#7016D4] focus:ring-2 focus:ring-[#7016D4]/15"
                          />
                        </div>

                        <input
                          required
                          type="text"
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          placeholder="Subject"
                          className="w-full rounded-xl border border-[#DFD6EC] px-4 py-3 text-[13.5px] focus:outline-none focus:border-[#7016D4] focus:ring-2 focus:ring-[#7016D4]/15"
                        />

                        <textarea
                          required
                          rows={5}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Your Message"
                          className="w-full rounded-xl border border-[#DFD6EC] px-4 py-3 text-[13.5px] resize-none focus:outline-none focus:border-[#7016D4] focus:ring-2 focus:ring-[#7016D4]/15"
                        />

                        {submitError && (
                          <p className="text-[12.5px] font-semibold text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
                            {submitError}
                          </p>
                        )}

                        <button
                          type="submit"
                          disabled={submitting}
                          className="btn-purple w-full text-white text-[14.5px] font-semibold py-3.5 rounded-full inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                        >
                          {submitting ? (
                            <>
                              <Loader2 size={16} className="animate-spin" />
                              Saving &amp; Opening WhatsApp…
                            </>
                          ) : (
                            <>
                              Send Message
                              <ArrowUpRight size={16} strokeWidth={2.4} />
                            </>
                          )}
                        </button>
                      </form>
                    </>
                  ) : (
                    <div className="py-10 text-center">
                      <span className="w-14 h-14 mx-auto rounded-full bg-[#F1E6FF] text-[#7016D4] flex items-center justify-center mb-4">
                        <CheckCircle2 size={30} />
                      </span>
                      <h3 className="text-[22px] font-extrabold text-[#15111E]">
                        Opening WhatsApp!
                      </h3>
                      <p className="text-[13.5px] text-[#665E73] mt-2 max-w-sm mx-auto leading-relaxed">
                        Thanks, <strong>{name}</strong>! Your message is ready to send
                        on WhatsApp (<strong>{brand.whatsapp}</strong>).
                      </p>
                      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6">
                        <a
                          href={submittedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-purple w-full sm:w-auto text-white text-[13.5px] font-semibold px-6 py-3 rounded-full inline-flex items-center justify-center gap-2"
                        >
                          <Send size={14} />
                          Open WhatsApp
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmittedUrl(null);
                            setName("");
                            setEmail("");
                            setSubject("");
                            setMessage("");
                          }}
                          className="btn-outline w-full sm:w-auto text-[#2A2336] text-[13.5px] font-semibold px-6 py-3 rounded-full cursor-pointer"
                        >
                          Send Another
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </div>
  );
}
