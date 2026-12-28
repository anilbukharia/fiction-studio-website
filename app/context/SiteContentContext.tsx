"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import {
  DEFAULT_SITE_CONTENT,
  SiteContentState,
  InquiryItem,
  normalizePortfolioCategory,
} from "../data/defaultSiteContent";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { getSupabaseConfig, SUPABASE_CONTENT_ROW_ID } from "@/lib/supabase/env";

const STORAGE_KEY = "fiction_studio_cms_v1";

export type SyncStatus =
  | "local"
  | "cloud-loading"
  | "cloud-synced"
  | "cloud-error";

interface SaveCloudResult {
  ok: boolean;
  mode: "cloud" | "local";
  error?: string;
}

interface AddInquiryResult {
  ok: boolean;
  id?: string;
  mode: "cloud" | "local";
  error?: string;
}

interface FetchInquiriesResult {
  ok: boolean;
  items: InquiryItem[];
  error?: string;
}

interface CloudMutationResult {
  ok: boolean;
  error?: string;
}

interface SiteContentContextValue {
  content: SiteContentState;
  hydrated: boolean;
  isSupabaseConfigured: boolean;
  syncStatus: SyncStatus;
  lastSyncedAt: string | null;
  updateContent: (updater: (prev: SiteContentState) => SiteContentState) => void;
  saveContent: (next: SiteContentState) => Promise<SaveCloudResult>;
  refreshFromCloud: (includeInquiries?: boolean) => Promise<void>;
  fetchInquiriesFromCloud: () => Promise<FetchInquiriesResult>;
  migrateLocalToCloud: () => Promise<{ ok: boolean; inquiriesMigrated: number; error?: string }>;
  getRawLocalBackup: () => string | null;
  addInquiry: (entry: Omit<InquiryItem, "id" | "createdAt" | "read">) => Promise<AddInquiryResult>;
  markInquiryReadInCloud: (id: string, read: boolean) => Promise<CloudMutationResult>;
  deleteInquiryInCloud: (id: string) => Promise<CloudMutationResult>;
  resetToDefault: () => Promise<SaveCloudResult>;
  exportJson: () => string;
  importJson: (raw: string) => { ok: boolean; error?: string };
}

const SiteContentContext = createContext<SiteContentContextValue>({
  content: DEFAULT_SITE_CONTENT,
  hydrated: false,
  isSupabaseConfigured: false,
  syncStatus: "local",
  lastSyncedAt: null,
  updateContent: () => {},
  saveContent: async () => ({ ok: false, mode: "local" }),
  refreshFromCloud: async () => {},
  fetchInquiriesFromCloud: async () => ({ ok: false, items: [] }),
  migrateLocalToCloud: async () => ({ ok: false, inquiriesMigrated: 0 }),
  getRawLocalBackup: () => null,
  addInquiry: async () => ({ ok: false, mode: "local" }),
  markInquiryReadInCloud: async () => ({ ok: false, error: "Context not initialized." }),
  deleteInquiryInCloud: async () => ({ ok: false, error: "Context not initialized." }),
  resetToDefault: async () => ({ ok: false, mode: "local" }),
  exportJson: () => JSON.stringify(DEFAULT_SITE_CONTENT, null, 2),
  importJson: () => ({ ok: false }),
});

function mergeWithDefaults(parsed: Partial<SiteContentState>): SiteContentState {
  return {
    ...DEFAULT_SITE_CONTENT,
    ...parsed,
    brand: { ...DEFAULT_SITE_CONTENT.brand, ...(parsed.brand || {}) },
    socials: { ...DEFAULT_SITE_CONTENT.socials, ...(parsed.socials || {}) },
    homeHero: { ...DEFAULT_SITE_CONTENT.homeHero, ...(parsed.homeHero || {}) },
    ctaBanner: { ...DEFAULT_SITE_CONTENT.ctaBanner, ...(parsed.ctaBanner || {}) },
    vision: { ...DEFAULT_SITE_CONTENT.vision, ...(parsed.vision || {}) },
    portfolioWorks: (
      parsed.portfolioWorks || DEFAULT_SITE_CONTENT.portfolioWorks
    ).map((item) => ({
      ...item,
      category: normalizePortfolioCategory(item.category),
    })),
    sourceCodes: (parsed.sourceCodes || DEFAULT_SITE_CONTENT.sourceCodes).map((item) => {
      const cat = String(item.category);
      if (cat === "Website Code" || cat === "Full Stack") {
        return { ...item, category: "Websites" as const };
      }
      if (cat === "App Code") {
        return { ...item, category: "Applications" as const };
      }
      return item;
    }),
    adminSettings: {
      totalViewsLabel:
        parsed.adminSettings?.totalViewsLabel ||
        DEFAULT_SITE_CONTENT.adminSettings.totalViewsLabel,
    },
    pricingPackages: {
      ...DEFAULT_SITE_CONTENT.pricingPackages,
      ...(parsed.pricingPackages || {}),
    },
  };
}

function readLocalContent(): SiteContentState | null {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return null;
    const parsed = JSON.parse(saved) as Partial<SiteContentState>;
    return mergeWithDefaults(parsed);
  } catch {
    return null;
  }
}

export function SiteContentProvider({ children }: { children: React.ReactNode }) {
  const { isConfigured: isSupabaseConfigured } = getSupabaseConfig();
  const [content, setContent] = useState<SiteContentState>(DEFAULT_SITE_CONTENT);
  const [hydrated, setHydrated] = useState(false);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(
    isSupabaseConfigured ? "cloud-loading" : "local"
  );
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);

  const persistLocal = useCallback((next: SiteContentState) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore quota errors
    }
  }, []);

  const fetchInquiriesFromCloud = useCallback(async (): Promise<FetchInquiriesResult> => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      const local = readLocalContent() || DEFAULT_SITE_CONTENT;
      return { ok: true, items: local.inquiries };
    }

    try {
      const { data: inqRows, error } = await supabase
        .from("inquiries")
        .select("id, name, contact, subject, message, source, is_read, created_at")
        .order("created_at", { ascending: false });

      if (error) {
        return {
          ok: false,
          items: [],
          error: error.code ? `${error.code}: ${error.message}` : error.message,
        };
      }

      const items: InquiryItem[] = (inqRows || []).map(
        (r: {
          id: string;
          name: string;
          contact: string;
          subject: string;
          message: string;
          source: string;
          is_read: boolean;
          created_at?: string | null;
        }) => ({
        id: r.id,
        name: r.name,
        contact: r.contact,
        subject: r.subject,
        message: r.message,
        source: r.source === "Contact Page" ? "Contact Page" : "Quote Modal",
        read: Boolean(r.is_read),
        createdAt: r.created_at
          ? new Date(r.created_at).toLocaleString("en-IN", {
              day: "2-digit",
              month: "short",
              hour: "2-digit",
              minute: "2-digit",
            })
          : "Recent",
      }));

      setContent((prev) => {
        const updated = { ...prev, inquiries: items };
        persistLocal(updated);
        return updated;
      });

      return { ok: true, items };
    } catch (err) {
      return {
        ok: false,
        items: [],
        error: err instanceof Error ? err.message : "Failed to fetch inquiries.",
      };
    }
  }, [persistLocal]);

  const refreshFromCloud = useCallback(
    async (includeInquiries = false) => {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        setSyncStatus("local");
        return;
      }

      setSyncStatus("cloud-loading");
      try {
        const { data: row, error } = await supabase
          .from("site_content")
          .select("data, updated_at")
          .eq("id", SUPABASE_CONTENT_ROW_ID)
          .maybeSingle();

        if (error) {
          setSyncStatus("cloud-error");
          return;
        }

        if (row && row.data && typeof row.data === "object") {
          const cloudPublic = row.data as Partial<SiteContentState>;
          setLastSyncedAt(row.updated_at || new Date().toISOString());
          // IMPORTANT: Never overwrite live inquiries state when refreshing public site_content!
          setContent((prev) => {
            const merged = mergeWithDefaults({
              ...cloudPublic,
              inquiries: prev.inquiries,
            });
            persistLocal(merged);
            return merged;
          });
        }

        if (includeInquiries) {
          await fetchInquiriesFromCloud();
        }

        setSyncStatus("cloud-synced");
      } catch {
        setSyncStatus("cloud-error");
      }
    },
    [persistLocal, fetchInquiriesFromCloud]
  );

  // Initial load: localStorage first (instant paint), then cloud fetch if Supabase is configured
  useEffect(() => {
    const local = readLocalContent();
    if (local) {
      setContent(local);
    }
    if (isSupabaseConfigured) {
      void refreshFromCloud(false).finally(() => setHydrated(true));
    } else {
      setHydrated(true);
    }
  }, [isSupabaseConfigured, refreshFromCloud]);

  const updateContent = useCallback(
    (updater: (prev: SiteContentState) => SiteContentState) => {
      setContent((prev) => {
        const next = updater(prev);
        persistLocal(next);
        return next;
      });
    },
    [persistLocal]
  );

  const saveContent = useCallback(
    async (next: SiteContentState): Promise<SaveCloudResult> => {
      // Keep localStorage updated as instant cache
      setContent(next);
      persistLocal(next);

      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        setSyncStatus("local");
        return { ok: true, mode: "local" };
      }

      try {
        // Strip inquiries from the public site_content JSON blob (inquiries live in their own RLS table)
        const { inquiries: _omitInquiries, ...publicContent } = next;
        const sanitizedPublicContent = {
          ...publicContent,
          adminSettings: {
            totalViewsLabel:
              publicContent.adminSettings?.totalViewsLabel ||
              DEFAULT_SITE_CONTENT.adminSettings.totalViewsLabel,
          },
        };
        const { data: userData } = await supabase.auth.getUser();

        const { error } = await supabase.from("site_content").upsert(
          {
            id: SUPABASE_CONTENT_ROW_ID,
            data: sanitizedPublicContent,
            updated_at: new Date().toISOString(),
            updated_by: userData?.user?.id || null,
          },
          { onConflict: "id" }
        );

        if (error) {
          setSyncStatus("cloud-error");
          return { ok: false, mode: "cloud", error: error.message };
        }

        setSyncStatus("cloud-synced");
        setLastSyncedAt(new Date().toISOString());
        return { ok: true, mode: "cloud" };
      } catch (err) {
        setSyncStatus("cloud-error");
        return {
          ok: false,
          mode: "cloud",
          error: err instanceof Error ? err.message : "Cloud save failed.",
        };
      }
    },
    [persistLocal]
  );

  const migrateLocalToCloud = useCallback(async () => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      return {
        ok: false,
        inquiriesMigrated: 0,
        error: "Supabase environment variables are not configured.",
      };
    }

    try {
      const local = readLocalContent() || content;
      const { inquiries, ...publicContent } = local;
      const sanitizedPublicContent = {
        ...publicContent,
        adminSettings: {
          totalViewsLabel:
            publicContent.adminSettings?.totalViewsLabel ||
            DEFAULT_SITE_CONTENT.adminSettings.totalViewsLabel,
        },
      };
      const { data: userData } = await supabase.auth.getUser();

      // 1. Upsert site content without wiping anything unless confirmed by admin
      const { error: contentErr } = await supabase.from("site_content").upsert(
        {
          id: SUPABASE_CONTENT_ROW_ID,
          data: sanitizedPublicContent,
          updated_at: new Date().toISOString(),
          updated_by: userData?.user?.id || null,
        },
        { onConflict: "id" }
      );
      if (contentErr) {
        return { ok: false, inquiriesMigrated: 0, error: contentErr.message };
      }

      // 2. Migrate local inquiries safely with upsert (never duplicates)
      let migratedCount = 0;
      if (Array.isArray(inquiries) && inquiries.length > 0) {
        const rows = inquiries.map((inq) => ({
          id: inq.id,
          name: inq.name.slice(0, 150) || "Visitor",
          contact: inq.contact.slice(0, 200) || "N/A",
          subject: inq.subject.slice(0, 200) || "General Inquiry",
          message: inq.message.slice(0, 4000) || "-",
          source: inq.source === "Contact Page" ? "Contact Page" : "Quote Modal",
          is_read: Boolean(inq.read),
        }));

        const { error: inqErr } = await supabase
          .from("inquiries")
          .upsert(rows, { onConflict: "id" });

        if (inqErr) {
          const msg = inqErr.code ? `${inqErr.code}: ${inqErr.message}` : inqErr.message;
          return {
            ok: false,
            inquiriesMigrated: 0,
            error: `Site content migrated, but inquiries migration failed (${msg}).`,
          };
        }

        migratedCount = rows.length;
      }

      await refreshFromCloud(true);
      return { ok: true, inquiriesMigrated: migratedCount };
    } catch (err) {
      return {
        ok: false,
        inquiriesMigrated: 0,
        error: err instanceof Error ? err.message : "Migration failed.",
      };
    }
  }, [content, refreshFromCloud]);

  const getRawLocalBackup = useCallback(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  }, []);

  const addInquiry = useCallback(
    async (
      entry: Omit<InquiryItem, "id" | "createdAt" | "read">
    ): Promise<AddInquiryResult> => {
      const cleanName = entry.name.trim().slice(0, 150);
      const cleanContact = entry.contact.trim().slice(0, 200);
      const cleanSubject = entry.subject.trim().slice(0, 200);
      const cleanMessage = entry.message.trim().slice(0, 4000);
      const cleanSource: InquiryItem["source"] =
        entry.source === "Contact Page" ? "Contact Page" : "Quote Modal";

      if (!cleanName || !cleanContact || !cleanSubject || !cleanMessage) {
        return {
          ok: false,
          mode: "local",
          error: "Please fill in all required fields before sending.",
        };
      }

      const id = `inq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const supabase = getSupabaseBrowserClient();

      if (supabase) {
        try {
          const { error } = await supabase.from("inquiries").insert({
            id,
            name: cleanName,
            contact: cleanContact,
            subject: cleanSubject,
            message: cleanMessage,
            source: cleanSource,
            is_read: false,
          });

          if (error) {
            return {
              ok: false,
              mode: "cloud",
              error: error.code
                ? `${error.code}: ${error.message}`
                : error.message || "Could not save inquiry to database.",
            };
          }

          const newItem: InquiryItem = {
            id,
            name: cleanName,
            contact: cleanContact,
            subject: cleanSubject,
            message: cleanMessage,
            source: cleanSource,
            createdAt: "Just now",
            read: false,
          };
          setContent((prev) => {
            const next = { ...prev, inquiries: [newItem, ...prev.inquiries] };
            persistLocal(next);
            return next;
          });

          return { ok: true, id, mode: "cloud" };
        } catch (err) {
          return {
            ok: false,
            mode: "cloud",
            error:
              err instanceof Error
                ? err.message
                : "Network error while saving inquiry.",
          };
        }
      }

      const newItem: InquiryItem = {
        id,
        name: cleanName,
        contact: cleanContact,
        subject: cleanSubject,
        message: cleanMessage,
        source: cleanSource,
        createdAt: "Just now",
        read: false,
      };
      setContent((prev) => {
        const next = { ...prev, inquiries: [newItem, ...prev.inquiries] };
        persistLocal(next);
        return next;
      });
      return { ok: true, id, mode: "local" };
    },
    [persistLocal]
  );

  const markInquiryReadInCloud = useCallback(
    async (id: string, read: boolean): Promise<CloudMutationResult> => {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        setContent((prev) => {
          const next = {
            ...prev,
            inquiries: prev.inquiries.map((i) =>
              i.id === id ? { ...i, read } : i
            ),
          };
          persistLocal(next);
          return next;
        });
        return { ok: true };
      }

      try {
        const { error } = await supabase
          .from("inquiries")
          .update({ is_read: read })
          .eq("id", id);

        if (error) {
          return {
            ok: false,
            error: error.code ? `${error.code}: ${error.message}` : error.message,
          };
        }

        setContent((prev) => {
          const next = {
            ...prev,
            inquiries: prev.inquiries.map((i) =>
              i.id === id ? { ...i, read } : i
            ),
          };
          persistLocal(next);
          return next;
        });
        return { ok: true };
      } catch (err) {
        return {
          ok: false,
          error:
            err instanceof Error
              ? err.message
              : "Network error while updating inquiry.",
        };
      }
    },
    [persistLocal]
  );

  const deleteInquiryInCloud = useCallback(
    async (id: string): Promise<CloudMutationResult> => {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        setContent((prev) => {
          const next = {
            ...prev,
            inquiries: prev.inquiries.filter((i) => i.id !== id),
          };
          persistLocal(next);
          return next;
        });
        return { ok: true };
      }

      try {
        const { error } = await supabase.from("inquiries").delete().eq("id", id);
        if (error) {
          return {
            ok: false,
            error: error.code ? `${error.code}: ${error.message}` : error.message,
          };
        }

        setContent((prev) => {
          const next = {
            ...prev,
            inquiries: prev.inquiries.filter((i) => i.id !== id),
          };
          persistLocal(next);
          return next;
        });
        return { ok: true };
      } catch (err) {
        return {
          ok: false,
          error:
            err instanceof Error
              ? err.message
              : "Network error while deleting inquiry.",
        };
      }
    },
    [persistLocal]
  );

  const resetToDefault = useCallback(async (): Promise<SaveCloudResult> => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setContent(DEFAULT_SITE_CONTENT);
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // ignore
      }
      return { ok: true, mode: "local" };
    }

    // Save default PUBLIC content to Supabase while preserving existing cloud inquiries
    const nextPublic: SiteContentState = {
      ...DEFAULT_SITE_CONTENT,
      inquiries: content.inquiries,
    };

    try {
      const { inquiries: _omitInquiries, ...publicContent } = nextPublic;
      const sanitizedPublicContent = {
        ...publicContent,
        adminSettings: {
          totalViewsLabel: DEFAULT_SITE_CONTENT.adminSettings.totalViewsLabel,
        },
      };
      const { data: userData } = await supabase.auth.getUser();

      const { error } = await supabase.from("site_content").upsert(
        {
          id: SUPABASE_CONTENT_ROW_ID,
          data: sanitizedPublicContent,
          updated_at: new Date().toISOString(),
          updated_by: userData?.user?.id || null,
        },
        { onConflict: "id" }
      );

      if (error) {
        setSyncStatus("cloud-error");
        return {
          ok: false,
          mode: "cloud",
          error: error.code ? `${error.code}: ${error.message}` : error.message,
        };
      }

      setContent(nextPublic);
      persistLocal(nextPublic);
      setSyncStatus("cloud-synced");
      setLastSyncedAt(new Date().toISOString());
      return { ok: true, mode: "cloud" };
    } catch (err) {
      setSyncStatus("cloud-error");
      return {
        ok: false,
        mode: "cloud",
        error:
          err instanceof Error
            ? err.message
            : "Failed to reset content in Supabase.",
      };
    }
  }, [content.inquiries, persistLocal]);

  const exportJson = useCallback(() => {
    return JSON.stringify(content, null, 2);
  }, [content]);

  const importJson = useCallback(
    (raw: string) => {
      try {
        const parsed = JSON.parse(raw) as Partial<SiteContentState>;
        if (!parsed || typeof parsed !== "object") {
          return { ok: false, error: "Invalid JSON structure." };
        }
        const merged = mergeWithDefaults(parsed);
        setContent(merged);
        persistLocal(merged);
        return { ok: true };
      } catch {
        return { ok: false, error: "Could not parse JSON file." };
      }
    },
    [persistLocal]
  );

  return (
    <SiteContentContext.Provider
      value={{
        content,
        hydrated,
        isSupabaseConfigured,
        syncStatus,
        lastSyncedAt,
        updateContent,
        saveContent,
        refreshFromCloud,
        fetchInquiriesFromCloud,
        migrateLocalToCloud,
        getRawLocalBackup,
        addInquiry,
        markInquiryReadInCloud,
        deleteInquiryInCloud,
        resetToDefault,
        exportJson,
        importJson,
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}
