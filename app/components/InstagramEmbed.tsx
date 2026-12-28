"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Instagram, Loader2 } from "lucide-react";
import { safeHref } from "@/lib/safeUrl";

interface InstagramOembedPayload {
  ok: boolean;
  canonicalUrl?: string;
  permalink?: string;
  version?: string;
  captioned?: boolean;
  platformLabel?: string;
  error?: string;
}

declare global {
  interface Window {
    instgrm?: {
      Embeds?: {
        process: () => void;
      };
    };
  }
}

const EMBED_SCRIPT_ID = "instagram-embed-js";
const EMBED_SCRIPT_SRC = "https://www.instagram.com/embed.js";

function loadInstagramEmbedScript(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.instgrm?.Embeds?.process) return Promise.resolve();

  return new Promise((resolve, reject) => {
    const existing = document.getElementById(EMBED_SCRIPT_ID) as HTMLScriptElement | null;
    if (existing) {
      const onLoad = () => resolve();
      const onErr = () => reject(new Error("Failed to load Instagram embed script."));
      if (window.instgrm?.Embeds?.process) {
        resolve();
        return;
      }
      existing.addEventListener("load", onLoad, { once: true });
      existing.addEventListener("error", onErr, { once: true });
      return;
    }

    const script = document.createElement("script");
    script.id = EMBED_SCRIPT_ID;
    script.src = EMBED_SCRIPT_SRC;
    script.async = true;
    script.addEventListener("load", () => resolve(), { once: true });
    script.addEventListener(
      "error",
      () => reject(new Error("Instagram embed script could not load.")),
      { once: true }
    );
    document.body.appendChild(script);
  });
}

interface InstagramEmbedProps {
  url: string;
  title: string;
  fallbackImage?: string;
}

export function InstagramEmbed({
  url,
  title,
  fallbackImage,
}: InstagramEmbedProps) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [embedData, setEmbedData] = useState<InstagramOembedPayload | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [iframeReady, setIframeReady] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const openHref = safeHref(embedData?.canonicalUrl || url, "");

  // 1. Fetch validated oEmbed metadata from our Next.js API route
  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    fetch(`/api/instagram-oembed?url=${encodeURIComponent(url)}`, {
      signal: controller.signal,
    })
      .then(async (res) => {
        const data = (await res.json()) as InstagramOembedPayload;
        if (!active) return;
        if (!res.ok || !data.ok || !data.permalink) {
          setEmbedData(data);
          setErrorMsg(
            data.error || "Instagram embedding is unavailable for this link."
          );
          setStatus("error");
          return;
        }
        setEmbedData(data);
        setStatus("ready");
      })
      .catch((err) => {
        if (!active || (err instanceof DOMException && err.name === "AbortError")) {
          return;
        }
        setErrorMsg("Could not load the embedded Instagram player right now.");
        setStatus("error");
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [url]);

  // 2. Load Instagram embed.js once and process the blockquote into the real player iframe
  useEffect(() => {
    if (status !== "ready" || !embedData?.permalink) return;
    let active = true;

    const node = containerRef.current;
    let observer: MutationObserver | null = null;
    if (node) {
      if (node.querySelector("iframe")) {
        queueMicrotask(() => {
          if (active) setIframeReady(true);
        });
      }
      observer = new MutationObserver(() => {
        if (node.querySelector("iframe")) {
          setIframeReady(true);
        }
      });
      observer.observe(node, { childList: true, subtree: true });
    }

    loadInstagramEmbedScript()
      .then(() => {
        if (!active) return;
        window.instgrm?.Embeds?.process();
      })
      .catch(() => {
        if (!active) return;
        setErrorMsg(
          "Instagram player script was blocked by the browser or network."
        );
        setStatus("error");
      });

    return () => {
      active = false;
      observer?.disconnect();
    };
  }, [status, embedData?.permalink]);

  if (status === "error") {
    return (
      <div className="relative aspect-[16/9] w-full bg-[#160F24] flex flex-col items-center justify-center text-center px-6 py-8 overflow-hidden">
        {fallbackImage && (
          <img
            src={fallbackImage}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#160A2B]/80 via-[#220E45]/85 to-[#160A2B]/95"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-sm space-y-3">
          <span className="w-12 h-12 mx-auto rounded-2xl bg-[#EC4899]/20 border border-[#F472B6]/40 text-[#F9A8D4] flex items-center justify-center">
            <Instagram size={22} />
          </span>
          <p className="text-[14px] font-bold text-white">
            Instagram player unavailable
          </p>
          <p className="text-[12.5px] text-white/80 leading-relaxed">
            {errorMsg || "This Reel or Post could not be embedded here."}
          </p>
          {openHref && (
            <a
              href={openHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-purple inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[13px] font-semibold text-white mt-1"
            >
              Open on Instagram
              <ArrowUpRight size={15} />
            </a>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-[#FAF7FE] flex flex-col items-center justify-start px-3 py-4 sm:px-5 sm:py-5 max-h-[62vh] overflow-y-auto"
    >
      {(status === "loading" || !iframeReady) && (
        <div className="flex items-center gap-2 text-[13px] font-semibold text-[#6414C2] py-4">
          <Loader2 size={16} className="animate-spin" />
          Loading Instagram player…
        </div>
      )}

      {status === "ready" && embedData?.permalink && (
        <blockquote
          key={embedData.permalink}
          className="instagram-media"
          data-instgrm-permalink={embedData.permalink}
          data-instgrm-version={embedData.version || "14"}
          {...(embedData.captioned ? { "data-instgrm-captioned": "" } : {})}
          style={{
            background: "#FFF",
            border: 0,
            borderRadius: "12px",
            boxShadow:
              "0 0 1px 0 rgba(0,0,0,0.35), 0 8px 24px 0 rgba(52,18,96,0.12)",
            margin: "0 auto",
            maxWidth: "540px",
            minWidth: "280px",
            padding: 0,
            width: "100%",
          }}
        >
          <div className="p-5 text-center">
            <a
              href={safeHref(embedData.permalink)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#7016D4] hover:underline"
            >
              <Instagram size={15} />
              View this post on Instagram
              <ArrowUpRight size={14} />
            </a>
          </div>
        </blockquote>
      )}
    </div>
  );
}
