"use client";

import React, { useState, useEffect } from "react";
import { X, Send, CheckCircle2, Loader2 } from "lucide-react";
import { useSiteContent } from "../context/SiteContentContext";

interface QuoteModalProps {
  open: boolean;
  defaultService?: string;
  onClose: () => void;
}

const SERVICE_OPTIONS = [
  "VFX video",
  "Video Editing",
  "Ai video Editing",
  "Home design",
  "Photo Editing",
  "App development",
  "Website Development",
  "Any online works",
  "Other",
];

function matchServiceOption(raw?: string): string {
  if (!raw) return SERVICE_OPTIONS[0];
  const lower = raw.trim().toLowerCase();
  const exact = SERVICE_OPTIONS.find((opt) => opt.toLowerCase() === lower);
  if (exact) return exact;
  if (lower.includes("vfx")) return "VFX video";
  if (lower.includes("ai")) return "Ai video Editing";
  if (lower.includes("photo")) return "Photo Editing";
  if (lower.includes("edit")) return "Video Editing";
  if (lower.includes("home")) return "Home design";
  if (lower.includes("app")) return "App development";
  if (lower.includes("web")) return "Website Development";
  if (lower.includes("online")) return "Any online works";
  return "Other";
}

export function QuoteModal({ open, defaultService, onClose }: QuoteModalProps) {
  const { content, addInquiry } = useSiteContent();
  const waDigits = content.brand.whatsapp.replace(/\D/g, "") || "7008136191";
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [service, setService] = useState(matchServiceOption(defaultService));
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    setService(matchServiceOption(defaultService));
  }, [defaultService]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const buildWhatsAppUrl = () => {
    const text = [
      "Hi Anil, I have a new project inquiry from Fiction Studio Website:",
      "",
      `Name: ${name.trim()}`,
      `Phone/Email: ${contact.trim()}`,
      `Service: ${service}`,
      `Details: ${message.trim()}`,
    ].join("\n");
    return `https://wa.me/91${waDigits}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitting(true);
    try {
      const result = await addInquiry({
        name: name.trim(),
        contact: contact.trim(),
        subject: service,
        message: message.trim(),
        source: "Quote Modal",
      });

      if (!result.ok) {
        setSubmitError(
          `Could not save your inquiry to the database. Please try again. (${result.error || "Unknown error"})`
        );
        return;
      }

      const waUrl = buildWhatsAppUrl();
      setSubmittedUrl(waUrl);
      window.open(waUrl, "_blank", "noopener,noreferrer");
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setSubmittedUrl(null);
    setName("");
    setContact("");
    setMessage("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#120A1E]/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Get a Quote"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-[26px] shadow-[0_30px_80px_rgba(12,4,28,0.4)] p-6 sm:p-8 relative animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 w-9 h-9 rounded-full bg-[#F5EFFC] text-[#352C44] flex items-center justify-center hover:bg-[#E7D8FA] transition-colors cursor-pointer"
        >
          <X size={18} />
        </button>

        {!submittedUrl ? (
          <>
            <p className="text-[11px] font-bold tracking-[0.16em] text-[#7016D4] uppercase">
              Fiction Studio
            </p>
            <h2 className="text-[24px] sm:text-[26px] font-extrabold text-[#15111E] tracking-[-0.025em] mt-1">
              Get a Quote
            </h2>
            <p className="text-[13px] text-[#665E73] mt-1">
              Fill in your details and your inquiry will open directly on WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[12px] font-semibold text-[#2A2336] mb-1">
                    Your Name
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full rounded-xl border border-[#DFD6EC] px-3.5 py-2.5 text-[13.5px] focus:outline-none focus:border-[#7016D4] focus:ring-2 focus:ring-[#7016D4]/15"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-[#2A2336] mb-1">
                    Phone or Email
                  </label>
                  <input
                    required
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#DFD6EC] px-3.5 py-2.5 text-[13.5px] focus:outline-none focus:border-[#7016D4] focus:ring-2 focus:ring-[#7016D4]/15"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#2A2336] mb-1">
                  Service Interested In
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-xl border border-[#DFD6EC] px-3.5 py-2.5 text-[13.5px] bg-white focus:outline-none focus:border-[#7016D4] focus:ring-2 focus:ring-[#7016D4]/15"
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#2A2336] mb-1">
                  Project Details
                </label>
                <textarea
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share timeline, goals, or reference ideas..."
                  className="w-full rounded-xl border border-[#DFD6EC] px-3.5 py-2.5 text-[13.5px] resize-none focus:outline-none focus:border-[#7016D4] focus:ring-2 focus:ring-[#7016D4]/15"
                />
              </div>

              <div className="pt-1 space-y-2.5">
                {submitError && (
                  <p className="text-[12px] font-semibold text-red-600 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2">
                    {submitError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-purple w-full text-white text-[14px] font-semibold py-3 rounded-full inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={15} className="animate-spin" />
                      Saving &amp; Opening WhatsApp…
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      Send Inquiry
                    </>
                  )}
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="py-6 text-center">
            <span className="w-14 h-14 mx-auto rounded-full bg-[#F1E6FF] text-[#7016D4] flex items-center justify-center mb-4">
              <CheckCircle2 size={30} />
            </span>
            <h3 className="text-[22px] font-extrabold text-[#15111E]">
              Opening WhatsApp!
            </h3>
            <p className="text-[13.5px] text-[#665E73] mt-2 max-w-sm mx-auto leading-relaxed">
              Thanks, <strong>{name}</strong>! Your inquiry for{" "}
              <strong>{service}</strong> is ready to send on WhatsApp (
              <strong>{content.brand.whatsapp}</strong>).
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
                onClick={resetAndClose}
                className="btn-outline w-full sm:w-auto text-[#2A2336] text-[13.5px] font-semibold px-6 py-3 rounded-full cursor-pointer"
              >
                Back to Website
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
