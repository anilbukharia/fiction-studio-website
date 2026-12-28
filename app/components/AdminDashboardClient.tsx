"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Home,
  PlayCircle,
  Layers,
  Monitor,
  Code2,
  LayoutTemplate,
  Sparkles,
  Mail,
  Settings,
  Wrench,
  Bell,
  ArrowUpRight,
  FolderKanban,
  LayoutGrid,
  Eye,
  Plus,
  Trash2,
  Download,
  Upload,
  RotateCcw,
  Check,
  Save,
  Menu,
  X,
  MessageCircle,
  Youtube,
  Instagram,
  Link2,
  Loader2,
  Image as ImageIcon,
  LogOut,
  Database,
  Cloud,
  CloudOff,
  RefreshCw,
} from "lucide-react";
import { useSiteContent } from "../context/SiteContentContext";
import {
  PORTFOLIO_CATEGORIES,
  PortfolioCategory,
  SiteContentState,
  PortfolioWorkItem,
  ServiceCatalogItem,
  DigitalSolutionItem,
  SoftwareToolItem,
  SourceCodeItem,
} from "../data/defaultSiteContent";
import { AdminAuthGate, AdminUserSession } from "./admin/AdminAuthGate";
import { MediaLibraryPanel } from "./admin/MediaLibraryPanel";
import { MediaPickerModal } from "./admin/MediaPickerModal";
import { buildInquiryReplyLink } from "@/lib/inquiryReply";
import { parseVideoUrl } from "@/lib/videoUrl";

type PortfolioCategoryValue = PortfolioCategory;

const PORTFOLIO_CATEGORY_OPTIONS: PortfolioCategoryValue[] = [...PORTFOLIO_CATEGORIES];

const PORTFOLIO_ADMIN_TABS: { key: "All" | PortfolioCategoryValue; label: string }[] = [
  { key: "All", label: "All Projects" },
  ...PORTFOLIO_CATEGORIES.map((category) => ({ key: category, label: category })),
];

const DEFAULT_QUOTE_BY_CATEGORY: Record<PortfolioCategoryValue, string> = {
  "Photo Editing": "Photo Editing",
  "Video Editing": "Video Editing",
  "AI Videography": "Ai video Editing",
  "Motion Graphics": "Video Editing",
  VFX: "VFX video",
  "3D": "VFX video",
  Animation: "VFX video",
  "Home Design": "Home design",
  "App Development": "App development",
  "Website Development": "Website Development",
};

const DEFAULT_IMAGE_BY_CATEGORY: Record<PortfolioCategoryValue, string> = {
  "Photo Editing": "/images/service-photo.jpg",
  "Video Editing": "/images/video-wedding.jpg",
  "AI Videography": "/images/ai-astronaut.jpg",
  "Motion Graphics": "/images/service-motion.jpg",
  VFX: "/images/vfx-warrior.jpg",
  "3D": "/images/service-3d.jpg",
  Animation: "/images/service-animation.jpg",
  "Home Design": "/images/home-design.jpg",
  "App Development": "/images/service-app.jpg",
  "Website Development": "/images/service-web.jpg",
};

type AdminTab =
  | "dashboard"
  | "portfolio"
  | "services"
  | "software"
  | "solutions"
  | "sourcecode"
  | "homepage"
  | "vision"
  | "inquiries"
  | "media"
  | "settings";

const SIDEBAR_ITEMS: { key: AdminTab; label: string; icon: React.ElementType }[] = [
  { key: "dashboard", label: "Dashboard", icon: Home },
  { key: "portfolio", label: "Portfolio", icon: PlayCircle },
  { key: "services", label: "Services & Pricing", icon: Layers },
  { key: "software", label: "Software Used", icon: Wrench },
  { key: "solutions", label: "Websites & Apps", icon: Monitor },
  { key: "sourcecode", label: "Buy Store", icon: Code2 },
  { key: "homepage", label: "Homepage", icon: LayoutTemplate },
  { key: "vision", label: "Vision Page", icon: Sparkles },
  { key: "inquiries", label: "Inquiries", icon: Mail },
  { key: "media", label: "Media Library", icon: ImageIcon },
  { key: "settings", label: "Settings & Security", icon: Settings },
];

export function AdminDashboardClient() {
  return (
    <AdminAuthGate>
      {({ session, signOut }) => (
        <AdminWorkspace session={session} signOut={signOut} />
      )}
    </AdminAuthGate>
  );
}

function AdminWorkspace({
  session,
  signOut,
}: {
  session: AdminUserSession;
  signOut: () => Promise<void>;
}) {
  const {
    content,
    hydrated,
    isSupabaseConfigured,
    syncStatus,
    lastSyncedAt,
    saveContent,
    refreshFromCloud,
    fetchInquiriesFromCloud,
    migrateLocalToCloud,
    markInquiryReadInCloud,
    deleteInquiryInCloud,
    resetToDefault,
    exportJson,
    importJson,
  } = useSiteContent();

  const [draft, setDraft] = useState<SiteContentState>(content);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [saving, setSaving] = useState(false);
  const [migrating, setMigrating] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    content.servicesCatalog[0]?.id || "vfx"
  );
  const [ytQuickUrl, setYtQuickUrl] = useState("");
  const [ytLoadingId, setYtLoadingId] = useState<string | null>(null);
  const [ytError, setYtError] = useState<string | null>(null);
  const [ytSuccess, setYtSuccess] = useState<string | null>(null);
  const [manualFallbackUrl, setManualFallbackUrl] = useState<{
    canonicalUrl: string;
    platformLabel: string;
  } | null>(null);
  const [buyAdminFilter, setBuyAdminFilter] = useState<string>("All");
  const [portfolioCategoryFilter, setPortfolioCategoryFilter] = useState<
    "All" | PortfolioCategoryValue
  >("All");
  const [mediaPickerCallback, setMediaPickerCallback] = useState<
    ((url: string) => void) | null
  >(null);
  const [inquiriesLoading, setInquiriesLoading] = useState(false);
  const [inquiriesError, setInquiriesError] = useState<string | null>(null);
  const [inquiryBusyId, setInquiryBusyId] = useState<string | null>(null);
  const [settingsError, setSettingsError] = useState<string | null>(null);
  const [resetting, setResetting] = useState(false);
  const [cloudInquiries, setCloudInquiries] = useState(content.inquiries);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadCloudInquiries = React.useCallback(async () => {
    setInquiriesLoading(true);
    setInquiriesError(null);
    try {
      const res = await fetchInquiriesFromCloud();
      if (res.ok) {
        setCloudInquiries(res.items);
      } else {
        setInquiriesError(res.error || "Could not load inquiries from Supabase.");
      }
    } finally {
      setInquiriesLoading(false);
    }
  }, [fetchInquiriesFromCloud]);

  // Pull cloud content & inquiries when an authorized Supabase admin enters
  useEffect(() => {
    if (session.mode === "supabase") {
      void refreshFromCloud(false);
      void loadCloudInquiries();
    } else {
      setCloudInquiries(content.inquiries);
    }
  }, [session.mode, refreshFromCloud, loadCloudInquiries]);

  // Always refresh inquiries from Supabase whenever switching to the Inquiries tab
  useEffect(() => {
    if (activeTab === "inquiries" && session.mode === "supabase") {
      void loadCloudInquiries();
    }
  }, [activeTab, session.mode, loadCloudInquiries]);

  useEffect(() => {
    if (hydrated && !hasUnsavedChanges) {
      setDraft(content);
    }
  }, [hydrated, content, hasUnsavedChanges]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const editDraft = (updater: (prev: SiteContentState) => SiteContentState) => {
    setDraft((prev) => updater(prev));
    setHasUnsavedChanges(true);
  };

  const handleSaveAll = async () => {
    setSaving(true);
    try {
      const result = await saveContent(draft);
      if (result.ok) {
        setHasUnsavedChanges(false);
        showToast(
          result.mode === "cloud"
            ? "Saved to Supabase Cloud!"
            : "Saved locally (connect Supabase for cloud sync)"
        );
      } else {
        showToast(result.error || "Cloud save failed — saved locally.");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleMigrateToSupabase = async () => {
    if (
      !window.confirm(
        "Before migrating, we recommend exporting a JSON backup. Migrate current localStorage content & inquiries to Supabase PostgreSQL now?"
      )
    ) {
      return;
    }
    setMigrating(true);
    setSettingsError(null);
    try {
      const res = await migrateLocalToCloud();
      if (res.ok) {
        setHasUnsavedChanges(false);
        showToast(`Migrated to Supabase (${res.inquiriesMigrated} inquiries synced)!`);
      } else {
        setSettingsError(res.error || "Migration failed.");
        showToast(res.error || "Migration failed.");
      }
    } finally {
      setMigrating(false);
    }
  };

  const openMediaPicker = (onPick: (url: string) => void) => {
    setMediaPickerCallback(() => onPick);
  };

  const fetchVideoMeta = async (url: string) => {
    const res = await fetch(`/api/video-metadata?url=${encodeURIComponent(url)}`);
    const data = (await res.json()) as {
      ok?: boolean;
      error?: string;
      platform?: "youtube" | "instagram";
      kind?: string;
      platformLabel?: string;
      videoId?: string;
      canonicalUrl?: string;
      youtubeUrl?: string;
      title?: string | null;
      author?: string | null;
      description?: string | null;
      thumbnail?: string | null;
      duration?: string | null;
      metadataAvailable?: boolean;
    };
    if (!res.ok || data.ok === false) {
      const err = new Error(
        data.error || "Failed to fetch video metadata."
      ) as Error & {
        canonicalUrl?: string;
        platformLabel?: string;
        platform?: string;
      };
      err.canonicalUrl = data.canonicalUrl;
      err.platformLabel = data.platformLabel;
      err.platform = data.platform;
      throw err;
    }
    return data;
  };

  const handleAddManualWithVideoLink = (canonicalUrl: string, platformLabel: string) => {
    const assignedCategory: PortfolioCategoryValue =
      portfolioCategoryFilter === "All" ? "VFX" : portfolioCategoryFilter;
    const isIg = platformLabel.toLowerCase().includes("instagram");
    const newWork: PortfolioWorkItem = {
      id: `${isIg ? "ig" : "vid"}-manual-${Date.now()}`,
      title: "",
      subtitle: platformLabel,
      category: assignedCategory,
      duration: "",
      image: DEFAULT_IMAGE_BY_CATEGORY[assignedCategory] || "/images/vfx-warrior.jpg",
      youtubeUrl: canonicalUrl,
      description: "",
      tools: [platformLabel, "Fiction Studio"],
      year: "2026",
      quoteOption: DEFAULT_QUOTE_BY_CATEGORY[assignedCategory],
    };
    editDraft((p) => ({
      ...p,
      portfolioWorks: [newWork, ...p.portfolioWorks],
    }));
    setYtError(null);
    setManualFallbackUrl(null);
    setYtSuccess(
      `Blank ${platformLabel} project added to ${assignedCategory} with source link saved. Enter title, thumbnail & details, then click Save Changes.`
    );
    setYtQuickUrl("");
    showToast(`Added manual ${platformLabel} draft!`);
  };

  const handleQuickAddVideo = async () => {
    const trimmed = ytQuickUrl.trim();
    if (!trimmed) return;
    setYtError(null);
    setYtSuccess(null);
    setManualFallbackUrl(null);

    const parsed = parseVideoUrl(trimmed);
    if (!parsed) {
      setYtError(
        "Unsupported URL. Paste a valid YouTube (watch, youtu.be, Shorts, embed) or Instagram (Reel or Post) link."
      );
      return;
    }

    setYtLoadingId("quick");
    try {
      const info = await fetchVideoMeta(trimmed);
      const assignedCategory: PortfolioCategoryValue =
        portfolioCategoryFilter === "All" ? "VFX" : portfolioCategoryFilter;
      const platformLabel = info.platformLabel || parsed.label;
      const isIg = parsed.platform === "instagram";
      const safeTitle =
        info.title || (isIg ? "Instagram Project (Edit Title)" : "YouTube Video");
      const newWork: PortfolioWorkItem = {
        id: `${isIg ? "ig" : "yt"}-${info.videoId || parsed.id}-${Date.now()}`,
        title: safeTitle,
        subtitle: info.author || platformLabel,
        category: assignedCategory,
        duration: info.duration || (isIg ? "Reel" : "YouTube"),
        image:
          info.thumbnail ||
          DEFAULT_IMAGE_BY_CATEGORY[assignedCategory] ||
          "/images/vfx-warrior.jpg",
        youtubeUrl: info.canonicalUrl || info.youtubeUrl || parsed.canonicalUrl,
        description: info.description || "",
        tools: [platformLabel, "Fiction Studio"],
        year: "2026",
        quoteOption: DEFAULT_QUOTE_BY_CATEGORY[assignedCategory],
      };
      editDraft((p) => ({
        ...p,
        portfolioWorks: [newWork, ...p.portfolioWorks],
      }));
      setYtQuickUrl("");
      setYtSuccess(
        `Fetched ${platformLabel} details into ${assignedCategory}${
          info.duration ? ` (duration ${info.duration})` : ""
        }. Review & edit fields below, then click Save Changes.`
      );
      showToast(`Added ${platformLabel} project to ${assignedCategory}!`);
    } catch (err) {
      const e = err as Error & { canonicalUrl?: string; platformLabel?: string };
      setYtError(e.message || "Could not fetch video metadata.");
      if (e.canonicalUrl && e.platformLabel) {
        setManualFallbackUrl({
          canonicalUrl: e.canonicalUrl,
          platformLabel: e.platformLabel,
        });
      }
    } finally {
      setYtLoadingId(null);
    }
  };

  const handleFetchIntoExistingProject = async (idx: number, url: string) => {
    const trimmed = url.trim();
    if (!trimmed) return;
    setYtError(null);
    setYtSuccess(null);
    setManualFallbackUrl(null);
    const parsed = parseVideoUrl(trimmed);
    if (!parsed) {
      setYtError(
        "Unsupported URL. Paste a valid YouTube or Instagram Reel/Post link."
      );
      return;
    }
    setYtLoadingId(`proj-${idx}`);
    try {
      const info = await fetchVideoMeta(trimmed);
      const platformLabel = info.platformLabel || parsed.label;
      editDraft((p) => {
        const next = [...p.portfolioWorks];
        const current = next[idx];
        next[idx] = {
          ...current,
          title: info.title || current.title,
          subtitle: info.author || current.subtitle,
          image: info.thumbnail || current.image,
          youtubeUrl: info.canonicalUrl || info.youtubeUrl || parsed.canonicalUrl,
          duration: info.duration || current.duration,
          description: info.description || current.description,
          tools: Array.from(new Set([platformLabel, ...(current.tools || [])])).slice(0, 4),
        };
        return { ...p, portfolioWorks: next };
      });
      setYtSuccess(
        `Updated project with available ${platformLabel} details. Click Save Changes.`
      );
      showToast(`Fetched ${platformLabel} details!`);
    } catch (err) {
      setYtError(err instanceof Error ? err.message : "Could not fetch video metadata.");
    } finally {
      setYtLoadingId(null);
    }
  };

  const handleExport = () => {
    const blob = new Blob([exportJson()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "fiction-studio-content.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("JSON backup downloaded!");
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = importJson(String(reader.result || ""));
      if (result.ok) {
        setHasUnsavedChanges(false);
        showToast("Backup imported! Click Save Changes to sync to Cloud.");
      } else {
        showToast(result.error || "Import failed.");
      }
    };
    reader.readAsText(file);
  };

  const unreadCount = cloudInquiries.filter((i) => !i.read).length;

  const activeServiceForPricing =
    draft.servicesCatalog.find((s) => s.id === selectedServiceId) ||
    draft.servicesCatalog[0];

  const activePricingTiers =
    (activeServiceForPricing &&
      draft.pricingPackages[activeServiceForPricing.id]) ||
    [];

  return (
    <div className="min-h-screen flex bg-[#F8F5FD] text-[#15111E]">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Deep Purple Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-[256px] shrink-0 bg-gradient-to-b from-[#2A0E56] via-[#1E093E] to-[#130529] text-white flex flex-col justify-between transition-transform duration-200 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="p-5 overflow-y-auto">
          <div className="flex items-center justify-between mb-1">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="text-[32px] font-black italic tracking-[-0.09em] text-white leading-none">
                F.
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-[14px] font-extrabold tracking-[0.04em]">
                  {draft.brand.name}
                </span>
                <span className="text-[10px] tracking-[0.2em] text-white/75 mt-0.5">
                  {draft.brand.subName}
                </span>
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-white/80 hover:text-white"
              aria-label="Close sidebar"
            >
              <X size={20} />
            </button>
          </div>
          <p className="text-[11px] font-semibold text-white/60 mb-4 pl-0.5">
            Admin Dashboard
          </p>

          {/* Mobile-only View Website / Return link inside sidebar drawer */}
          <Link
            href="/"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden mb-4 w-full flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/12 hover:bg-white/20 border border-white/15 text-white text-[13px] font-semibold transition-colors"
          >
            View Website
            <ArrowUpRight size={15} />
          </Link>

          <nav className="space-y-1">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.key);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-[13px] font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-[#8E2BFF] to-[#6B14CC] text-white shadow-[0_8px_20px_rgba(142,43,255,0.4)]"
                      : "text-white/75 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <Icon size={17} strokeWidth={2} className="shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.key === "inquiries" && unreadCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full text-[10.5px] font-bold bg-[#EC4899] text-white">
                      {unreadCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Admin Profile + Sign Out */}
        <div className="p-4 border-t border-white/10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="/images/hero-portrait%20front%20facing.png"
              alt={draft.brand.founderName}
              className="w-9 h-9 rounded-full object-cover object-top bg-[#E9D8FF] shrink-0"
            />
            <div className="min-w-0">
              <p className="text-[12.5px] font-bold text-white truncate">
                {draft.brand.founderName}
              </p>
              <p className="text-[10.5px] text-white/60 truncate">
                {session.mode === "supabase" ? session.email : "Local Mode"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => void signOut()}
            title="Sign Out"
            className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
          >
            <LogOut size={16} />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Sticky Top Bar */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#ECE5F5] px-4 sm:px-8 h-[72px] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl text-[#15111E] hover:bg-[#F5EFFC]"
              aria-label="Open sidebar"
            >
              <Menu size={22} />
            </button>
            <div className="min-w-0">
              <h1 className="text-[19px] sm:text-[22px] font-extrabold text-[#15111E] leading-tight truncate">
                {SIDEBAR_ITEMS.find((i) => i.key === activeTab)?.label || "Dashboard"}
              </h1>
              <div className="hidden sm:flex items-center gap-2 text-[11.5px] text-[#6E657E]">
                {isSupabaseConfigured ? (
                  <span className="inline-flex items-center gap-1 text-[#15803D] font-semibold">
                    <Cloud size={13} />
                    {syncStatus === "cloud-synced"
                      ? "Supabase Cloud Synced"
                      : syncStatus === "cloud-loading"
                        ? "Syncing…"
                        : "Cloud Issue"}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[#92400E] font-semibold">
                    <CloudOff size={13} />
                    Local Mode (add .env.local for Supabase)
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {toast && (
              <span className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8FAF0] text-[#15803D] text-[12px] font-semibold">
                <Check size={13} />
                {toast}
              </span>
            )}
            {hasUnsavedChanges && !toast && (
              <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF3C7] text-[#92400E] text-[11.5px] font-bold">
                Unsaved
              </span>
            )}
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSaveAll()}
              className={`inline-flex items-center gap-1.5 text-[12.5px] font-bold px-4 py-2 rounded-full transition-all cursor-pointer disabled:opacity-60 ${
                hasUnsavedChanges
                  ? "bg-[#16A34A] text-white shadow-[0_8px_20px_rgba(22,163,74,0.35)] hover:bg-[#15803D]"
                  : "bg-[#F3E9FF] text-[#5E14B8] hover:bg-[#E7D8FC]"
              }`}
            >
              {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
              Save Changes
            </button>
            <Link
              href="/"
              aria-label="View Website"
              title="View Website"
              className="btn-purple text-white text-[12px] sm:text-[12.5px] font-semibold px-3 sm:px-4 py-2 rounded-full inline-flex items-center gap-1 sm:gap-1.5 shrink-0"
            >
              <span className="hidden sm:inline">View Website</span>
              <span className="sm:hidden">Site</span>
              <ArrowUpRight size={14} />
            </Link>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className="relative w-9 h-9 rounded-full bg-[#F5EFFC] text-[#5B14B8] flex items-center justify-center hover:bg-[#EADDFB] cursor-pointer"
              aria-label="View inquiries"
            >
              <Bell size={17} />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#EC4899] ring-2 ring-white" />
              )}
            </button>
          </div>
        </header>

        <main className="p-5 sm:p-8 max-w-[1160px] w-full mx-auto space-y-6">
          {/* 1. DASHBOARD */}
          {activeTab === "dashboard" && (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {[
                  { icon: FolderKanban, label: "Total Projects", value: draft.portfolioWorks.length },
                  { icon: Layers, label: "Services", value: draft.servicesCatalog.length },
                  { icon: LayoutGrid, label: "Websites & Apps", value: draft.digitalSolutions.length },
                  { icon: Code2, label: "Buy Store Items", value: draft.sourceCodes.length },
                  { icon: Eye, label: "Total Views", value: draft.adminSettings.totalViewsLabel },
                ].map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className="bg-white border border-[#EBE4F4] rounded-[20px] p-4 card-shadow flex items-center gap-3.5"
                    >
                      <span className="w-11 h-11 rounded-2xl bg-[#F4ECFF] text-[#7016D4] flex items-center justify-center shrink-0">
                        <Icon size={21} strokeWidth={1.9} />
                      </span>
                      <div>
                        <p className="text-[22px] font-extrabold text-[#15111E] leading-none">
                          {stat.value}
                        </p>
                        <p className="text-[11.5px] text-[#6A6178] font-medium mt-1">
                          {stat.label}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-7 bg-white border border-[#EBE4F4] rounded-[22px] p-6 card-shadow">
                  <h2 className="text-[16px] font-extrabold text-[#15111E] mb-4">
                    Quick Actions
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveTab("portfolio")}
                      className="btn-purple text-white text-[13px] font-semibold py-2.5 px-3 rounded-xl inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Plus size={15} />
                      Add Project / YT
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("media")}
                      className="btn-outline text-[#1D162B] text-[13px] font-semibold py-2.5 px-3 rounded-xl inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <ImageIcon size={15} />
                      Media Library
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("sourcecode")}
                      className="btn-outline text-[#1D162B] text-[13px] font-semibold py-2.5 px-3 rounded-xl inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Plus size={15} />
                      Add Store Item
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("services")}
                      className="btn-outline text-[#1D162B] text-[13px] font-semibold py-2.5 px-3 rounded-xl cursor-pointer"
                    >
                      Update Pricing
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("homepage")}
                      className="btn-outline text-[#1D162B] text-[13px] font-semibold py-2.5 px-3 rounded-xl cursor-pointer"
                    >
                      Edit Homepage
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("settings")}
                      className="btn-outline text-[#1D162B] text-[13px] font-semibold py-2.5 px-3 rounded-xl cursor-pointer"
                    >
                      Sync &amp; Backup
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white border border-[#EBE4F4] rounded-[22px] p-6 card-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-[16px] font-extrabold text-[#15111E]">
                      Recent Inquiries
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab("inquiries")}
                      className="text-[12px] font-bold text-[#7016D4] cursor-pointer"
                    >
                      View All →
                    </button>
                  </div>
                  <div className="space-y-3">
                    {cloudInquiries.slice(0, 3).map((inq) => (
                      <div
                        key={inq.id}
                        className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#FAF7FE]"
                      >
                        <span className="w-9 h-9 rounded-full bg-[#EFE3FF] text-[#7016D4] font-extrabold text-[13px] flex items-center justify-center shrink-0">
                          {inq.name.charAt(0).toUpperCase()}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[13px] font-bold text-[#15111E] truncate">
                            {inq.name}
                          </p>
                          <p className="text-[11.5px] text-[#6B6279] truncate">
                            {inq.subject}
                          </p>
                        </div>
                        <span className="text-[11px] text-[#837A92] whitespace-nowrap">
                          {inq.createdAt}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#EBE4F4] rounded-[22px] p-6 card-shadow">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-[16px] font-extrabold text-[#15111E]">
                    Latest Projects
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab("portfolio")}
                    className="text-[12px] font-bold text-[#7016D4] cursor-pointer"
                  >
                    Manage Projects →
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {draft.portfolioWorks.slice(0, 4).map((work) => (
                    <div key={work.id}>
                      <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#1D1529]">
                        <img
                          src={work.image}
                          alt={work.title}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute left-2.5 bottom-2.5 px-2.5 py-0.5 rounded-full bg-[#4ADE80] text-[#052E16] text-[10px] font-bold">
                          Published
                        </span>
                      </div>
                      <p className="mt-2 text-[13.5px] font-bold text-[#15111E] truncate">
                        {work.title}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* 2. PORTFOLIO EDITOR (CATEGORY-WISE + YOUTUBE AUTO-FETCH + MEDIA PICKER) */}
          {activeTab === "portfolio" && (() => {
            const indexedWorks = draft.portfolioWorks.map((work, idx) => ({
              work,
              idx,
            }));
            const visibleWorks =
              portfolioCategoryFilter === "All"
                ? indexedWorks
                : indexedWorks.filter(
                    ({ work }) => work.category === portfolioCategoryFilter
                  );
            const activeCategoryForAdd: PortfolioCategoryValue =
              portfolioCategoryFilter === "All"
                ? "VFX"
                : portfolioCategoryFilter;
            const visibleTabs = PORTFOLIO_ADMIN_TABS;

            const detectedVideo = parseVideoUrl(ytQuickUrl);

            return (
              <div className="space-y-5">
                <div className="bg-gradient-to-r from-[#2D0E5C] via-[#4C1496] to-[#260D4B] text-white rounded-[22px] p-5 sm:p-6 shadow-[0_14px_34px_rgba(46,16,86,0.2)]">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex items-center gap-1">
                        <Youtube size={21} className="text-[#FF4E45]" />
                        <Instagram size={18} className="text-[#F472B6]" />
                      </span>
                      <h2 className="text-[16px] font-extrabold">
                        Quick Add Project from Video Link
                      </h2>
                    </div>

                    {ytQuickUrl.trim() && (
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                          detectedVideo?.platform === "youtube"
                            ? "bg-[#FF4E45]/20 text-[#FFD5D2] border border-[#FF4E45]/40"
                            : detectedVideo?.platform === "instagram"
                              ? "bg-[#EC4899]/20 text-[#FCE7F3] border border-[#EC4899]/40"
                              : "bg-amber-400/20 text-amber-100 border border-amber-300/40"
                        }`}
                      >
                        {detectedVideo?.platform === "youtube" ? (
                          <>
                            <Youtube size={13} className="text-[#FF6B63]" />
                            {detectedVideo.label} detected
                          </>
                        ) : detectedVideo?.platform === "instagram" ? (
                          <>
                            <Instagram size={12} className="text-[#F472B6]" />
                            {detectedVideo.label} detected
                          </>
                        ) : (
                          <>
                            <Link2 size={12} />
                            Unsupported link
                          </>
                        )}
                      </span>
                    )}
                  </div>
                  <p className="text-[12.5px] text-white/80 mb-3">
                    Paste a YouTube video or Instagram Reel URL — automatically fetch available project details into{" "}
                    <strong>{activeCategoryForAdd}</strong>.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      type="url"
                      value={ytQuickUrl}
                      onChange={(e) => {
                        setYtQuickUrl(e.target.value);
                        if (ytError) setYtError(null);
                        if (manualFallbackUrl) setManualFallbackUrl(null);
                      }}
                      placeholder="https://youtube.com/watch?v=... or https://www.instagram.com/reel/..."
                      className="flex-1 rounded-xl bg-white/95 text-[#15111E] px-4 py-2.5 text-[13.5px] focus:outline-none"
                    />
                    <button
                      type="button"
                      disabled={ytLoadingId === "quick" || !ytQuickUrl.trim()}
                      onClick={() => void handleQuickAddVideo()}
                      className="btn-purple px-5 py-2.5 rounded-xl text-[13px] font-bold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                    >
                      {ytLoadingId === "quick" ? (
                        <Loader2 size={15} className="animate-spin" />
                      ) : detectedVideo?.platform === "instagram" ? (
                        <Instagram size={16} />
                      ) : (
                        <Youtube size={16} />
                      )}
                      Fetch &amp; Add
                    </button>
                  </div>
                  {ytSuccess && (
                    <p className="text-[12px] text-[#86EFAC] font-semibold mt-2.5 inline-flex items-center gap-1.5">
                      <Check size={14} />
                      {ytSuccess}
                    </p>
                  )}
                  {ytError && (
                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-black/25 border border-[#FCA5A5]/35 px-3.5 py-2.5">
                      <p className="text-[12px] text-[#FECACA] font-semibold">{ytError}</p>
                      {manualFallbackUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            handleAddManualWithVideoLink(
                              manualFallbackUrl.canonicalUrl,
                              manualFallbackUrl.platformLabel
                            )
                          }
                          className="px-3 py-1.5 rounded-full bg-white text-[#4C1496] text-[11.5px] font-bold cursor-pointer shrink-0 hover:bg-[#F3E9FF]"
                        >
                          Add Manually with This Link
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Category-Wise Tabs with Counts */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {visibleTabs.map((tab) => {
                      const count =
                        tab.key === "All"
                          ? draft.portfolioWorks.length
                          : draft.portfolioWorks.filter(
                              (w) => w.category === tab.key
                            ).length;
                      const isActive = portfolioCategoryFilter === tab.key;
                      return (
                        <button
                          key={tab.key}
                          type="button"
                          onClick={() => setPortfolioCategoryFilter(tab.key)}
                          className={`whitespace-nowrap px-4 py-2 rounded-full text-[12.5px] font-semibold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                            isActive
                              ? "btn-purple text-white"
                              : "bg-white border border-[#E3D9F0] text-[#2F273E] hover:border-[#B68CE6] hover:text-[#7016D4]"
                          }`}
                        >
                          <span>{tab.label}</span>
                          <span
                            className={`text-[11px] font-bold px-1.5 py-0.5 rounded-full leading-none ${
                              isActive
                                ? "bg-white/25 text-white"
                                : "bg-[#F3E9FF] text-[#6A14CC]"
                            }`}
                          >
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const cat = activeCategoryForAdd;
                      const newWork: PortfolioWorkItem = {
                        id: `work-${Date.now()}`,
                        title: "New Project",
                        subtitle: "Creative Project",
                        category: cat,
                        duration: "1:30",
                        image: DEFAULT_IMAGE_BY_CATEGORY[cat] || "/images/vfx-warrior.jpg",
                        youtubeUrl: "",
                        description: "Describe your project highlights here.",
                        tools: ["After Effects", "Premiere Pro"],
                        year: "2026",
                        quoteOption: DEFAULT_QUOTE_BY_CATEGORY[cat],
                      };
                      editDraft((prev) => ({
                        ...prev,
                        portfolioWorks: [newWork, ...prev.portfolioWorks],
                      }));
                      showToast(
                        `Added new project to ${cat}! Click Save Changes.`
                      );
                    }}
                    className="btn-outline text-[#1D162B] text-[13px] font-semibold px-4 py-2 rounded-full inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <Plus size={15} />
                    Add New Project
                  </button>
                </div>

                {visibleWorks.length === 0 ? (
                  <div className="bg-white border border-[#EBE4F4] rounded-[20px] p-10 text-center text-[#6B6279] text-[13.5px]">
                    No projects in{" "}
                    <strong>{portfolioCategoryFilter}</strong>{" "}
                    yet. Click <strong>Add New Project</strong> or use YouTube Quick Add above.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {visibleWorks.map(({ work, idx }) => (
                      <div
                        key={work.id}
                        className="bg-white border border-[#EBE4F4] rounded-[20px] p-5 card-shadow grid grid-cols-1 md:grid-cols-12 gap-4"
                      >
                        <div className="md:col-span-3 space-y-2">
                          <img
                            src={work.image}
                            alt={work.title}
                            className="w-full aspect-[16/10] object-cover rounded-xl bg-[#1D1529]"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              openMediaPicker((url) =>
                                editDraft((p) => {
                                  const next = [...p.portfolioWorks];
                                  next[idx] = { ...next[idx], image: url };
                                  return { ...p, portfolioWorks: next };
                                })
                              )
                            }
                            className="w-full btn-outline text-[11.5px] font-bold py-1.5 rounded-full inline-flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <ImageIcon size={13} />
                            Choose Media
                          </button>
                        </div>
                        <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="sm:col-span-2 flex flex-col sm:flex-row gap-2">
                            <input
                              className="flex-1 rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px]"
                              value={work.youtubeUrl || ""}
                              placeholder="Paste YouTube or Instagram Reel/Post link to auto-fetch"
                              onChange={(e) => {
                                const val = e.target.value;
                                editDraft((p) => {
                                  const next = [...p.portfolioWorks];
                                  next[idx] = { ...next[idx], youtubeUrl: val };
                                  return { ...p, portfolioWorks: next };
                                });
                              }}
                            />
                            <button
                              type="button"
                              disabled={ytLoadingId === `proj-${idx}`}
                              onClick={() =>
                                void handleFetchIntoExistingProject(
                                  idx,
                                  work.youtubeUrl || ""
                                )
                              }
                              className={`px-3.5 py-2 rounded-xl text-[12px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0 ${
                                parseVideoUrl(work.youtubeUrl)?.platform === "instagram"
                                  ? "bg-[#FCE7F3] text-[#BE185D] hover:bg-[#FBCFE8]"
                                  : "bg-[#FEE2E2] text-[#B91C1C] hover:bg-[#FECACA]"
                              }`}
                            >
                              {ytLoadingId === `proj-${idx}` ? (
                                <Loader2 size={13} className="animate-spin" />
                              ) : parseVideoUrl(work.youtubeUrl)?.platform === "instagram" ? (
                                <Instagram size={14} />
                              ) : (
                                <Youtube size={14} />
                              )}
                              Auto-Fetch
                            </button>
                          </div>
                          <input
                            className="rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px] font-semibold"
                            value={work.title}
                            placeholder="Project Title"
                            onChange={(e) => {
                              const val = e.target.value;
                              editDraft((p) => {
                                const next = [...p.portfolioWorks];
                                next[idx] = { ...next[idx], title: val };
                                return { ...p, portfolioWorks: next };
                              });
                            }}
                          />
                          <input
                            className="rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px]"
                            value={work.subtitle}
                            placeholder="Subtitle"
                            onChange={(e) => {
                              const val = e.target.value;
                              editDraft((p) => {
                                const next = [...p.portfolioWorks];
                                next[idx] = { ...next[idx], subtitle: val };
                                return { ...p, portfolioWorks: next };
                              });
                            }}
                          />
                          <select
                            className="rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px] bg-white"
                            value={work.category}
                            aria-label="Project Category"
                            onChange={(e) => {
                              const val = e.target.value as PortfolioCategoryValue;
                              editDraft((p) => {
                                const next = [...p.portfolioWorks];
                                next[idx] = { ...next[idx], category: val };
                                return { ...p, portfolioWorks: next };
                              });
                              showToast(
                                `Moved to ${val}! Click Save Changes.`
                              );
                            }}
                          >
                            {PORTFOLIO_CATEGORY_OPTIONS.map((cat) => (
                              <option key={cat} value={cat}>
                                {cat}
                              </option>
                            ))}
                          </select>
                          <input
                            className="rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px]"
                            value={work.duration}
                            placeholder="Duration (e.g. 3:18)"
                            onChange={(e) => {
                              const val = e.target.value;
                              editDraft((p) => {
                                const next = [...p.portfolioWorks];
                                next[idx] = { ...next[idx], duration: val };
                                return { ...p, portfolioWorks: next };
                              });
                            }}
                          />
                          <input
                            className="rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px]"
                            value={work.quoteOption || ""}
                            placeholder="Quote option (e.g. VFX video)"
                            onChange={(e) => {
                              const val = e.target.value;
                              editDraft((p) => {
                                const next = [...p.portfolioWorks];
                                next[idx] = { ...next[idx], quoteOption: val };
                                return { ...p, portfolioWorks: next };
                              });
                            }}
                          />
                          <input
                            className="rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px]"
                            value={work.year}
                            placeholder="Year (e.g. 2026)"
                            onChange={(e) => {
                              const val = e.target.value;
                              editDraft((p) => {
                                const next = [...p.portfolioWorks];
                                next[idx] = { ...next[idx], year: val };
                                return { ...p, portfolioWorks: next };
                              });
                            }}
                          />
                          <input
                            className="sm:col-span-2 rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px]"
                            value={work.image}
                            placeholder="Image URL"
                            onChange={(e) => {
                              const val = e.target.value;
                              editDraft((p) => {
                                const next = [...p.portfolioWorks];
                                next[idx] = { ...next[idx], image: val };
                                return { ...p, portfolioWorks: next };
                              });
                            }}
                          />
                          <textarea
                            rows={2}
                            className="sm:col-span-2 rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px]"
                            value={work.description}
                            placeholder="Description"
                            onChange={(e) => {
                              const val = e.target.value;
                              editDraft((p) => {
                                const next = [...p.portfolioWorks];
                                next[idx] = { ...next[idx], description: val };
                                return { ...p, portfolioWorks: next };
                              });
                            }}
                          />
                          <div className="sm:col-span-2 flex justify-end">
                            <button
                              type="button"
                              onClick={() => {
                                if (
                                  window.confirm(
                                    `Delete project "${work.title}"? (Click Save Changes to publish.)`
                                  )
                                ) {
                                  editDraft((p) => ({
                                    ...p,
                                    portfolioWorks: p.portfolioWorks.filter(
                                      (w) => w.id !== work.id
                                    ),
                                  }));
                                }
                              }}
                              className="text-[12px] font-semibold text-red-600 inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Trash2 size={14} />
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })()}

          {/* 3. SERVICES & PRICING EDITOR (WITH MEDIA PICKER) */}
          {activeTab === "services" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[13.5px] text-[#5F566E]">
                  Edit services &amp; INR packages, then click <strong>Save Changes</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const id = `service-${Date.now()}`;
                    const newSvc: ServiceCatalogItem = {
                      id,
                      title: "New Service",
                      tabLabel: "New Service",
                      startingPrice: "₹999",
                      image: "/images/service-motion.jpg",
                      iconName: "sparkles",
                      items: ["Custom Option 1", "Custom Option 2"],
                      quoteOption: "Other",
                    };
                    editDraft((p) => ({
                      ...p,
                      servicesCatalog: [...p.servicesCatalog, newSvc],
                      pricingPackages: {
                        ...p.pricingPackages,
                        [id]: [
                          { name: "Starter", price: "₹999", subtitle: "Basic", features: ["Feature 1", "1 revision"] },
                          { name: "Standard", price: "₹2,499", subtitle: "Most Popular", popular: true, features: ["Feature 1", "3 revisions"] },
                          { name: "Pro", price: "₹5,999+", subtitle: "Complete Pack", features: ["Full service", "Priority delivery"] },
                        ],
                      },
                    }));
                    setSelectedServiceId(id);
                  }}
                  className="btn-purple text-white text-[13px] font-semibold px-4 py-2 rounded-full inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus size={15} />
                  Add Service
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {draft.servicesCatalog.map((svc) => (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => setSelectedServiceId(svc.id)}
                    className={`px-4 py-2 rounded-full text-[12.5px] font-semibold cursor-pointer ${
                      activeServiceForPricing?.id === svc.id
                        ? "btn-purple text-white"
                        : "bg-white border border-[#E3D9F0] text-[#2F273E]"
                    }`}
                  >
                    {svc.title}
                  </button>
                ))}
              </div>

              {activeServiceForPricing && (
                <div className="bg-white border border-[#EBE4F4] rounded-[22px] p-6 card-shadow space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <input
                      className="rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px] font-bold"
                      value={activeServiceForPricing.title}
                      onChange={(e) => {
                        const val = e.target.value;
                        editDraft((p) => ({
                          ...p,
                          servicesCatalog: p.servicesCatalog.map((s) =>
                            s.id === activeServiceForPricing.id
                              ? { ...s, title: val, tabLabel: val }
                              : s
                          ),
                        }));
                      }}
                    />
                    <input
                      className="rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px]"
                      value={activeServiceForPricing.startingPrice}
                      onChange={(e) => {
                        const val = e.target.value;
                        editDraft((p) => ({
                          ...p,
                          servicesCatalog: p.servicesCatalog.map((s) =>
                            s.id === activeServiceForPricing.id
                              ? { ...s, startingPrice: val }
                              : s
                          ),
                        }));
                      }}
                    />
                    <div className="flex gap-2">
                      <input
                        className="flex-1 min-w-0 rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px]"
                        value={activeServiceForPricing.image}
                        onChange={(e) => {
                          const val = e.target.value;
                          editDraft((p) => ({
                            ...p,
                            servicesCatalog: p.servicesCatalog.map((s) =>
                              s.id === activeServiceForPricing.id ? { ...s, image: val } : s
                            ),
                          }));
                        }}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          openMediaPicker((url) =>
                            editDraft((p) => ({
                              ...p,
                              servicesCatalog: p.servicesCatalog.map((s) =>
                                s.id === activeServiceForPricing.id ? { ...s, image: url } : s
                              ),
                            }))
                          )
                        }
                        className="btn-outline px-3 rounded-xl cursor-pointer shrink-0"
                        title="Choose from Media Library"
                      >
                        <ImageIcon size={16} />
                      </button>
                    </div>
                  </div>
                  <textarea
                    rows={4}
                    className="w-full rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px]"
                    value={activeServiceForPricing.items.join("\n")}
                    onChange={(e) => {
                      const list = e.target.value.split("\n").filter(Boolean);
                      editDraft((p) => ({
                        ...p,
                        servicesCatalog: p.servicesCatalog.map((s) =>
                          s.id === activeServiceForPricing.id ? { ...s, items: list } : s
                        ),
                      }));
                    }}
                  />
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {activePricingTiers.map((tier, tIdx) => (
                      <div
                        key={tier.name}
                        className="rounded-2xl border border-[#E6DCF5] bg-[#FAF7FE] p-4 space-y-2.5"
                      >
                        <p className="text-[13px] font-extrabold text-[#7016D4]">
                          {tier.name}
                        </p>
                        <input
                          className="w-full rounded-xl border border-[#DFD6EC] bg-white px-3 py-2 text-[13px] font-bold"
                          value={tier.price}
                          onChange={(e) => {
                            const val = e.target.value;
                            editDraft((p) => {
                              const tiers = [...(p.pricingPackages[activeServiceForPricing.id] || [])];
                              tiers[tIdx] = { ...tiers[tIdx], price: val };
                              return {
                                ...p,
                                pricingPackages: {
                                  ...p.pricingPackages,
                                  [activeServiceForPricing.id]: tiers,
                                },
                              };
                            });
                          }}
                        />
                        <input
                          className="w-full rounded-xl border border-[#DFD6EC] bg-white px-3 py-2 text-[12.5px]"
                          value={tier.subtitle}
                          onChange={(e) => {
                            const val = e.target.value;
                            editDraft((p) => {
                              const tiers = [...(p.pricingPackages[activeServiceForPricing.id] || [])];
                              tiers[tIdx] = { ...tiers[tIdx], subtitle: val };
                              return {
                                ...p,
                                pricingPackages: {
                                  ...p.pricingPackages,
                                  [activeServiceForPricing.id]: tiers,
                                },
                              };
                            });
                          }}
                        />
                        <textarea
                          rows={4}
                          className="w-full rounded-xl border border-[#DFD6EC] bg-white px-3 py-2 text-[12px]"
                          value={tier.features.join("\n")}
                          onChange={(e) => {
                            const feats = e.target.value.split("\n").filter(Boolean);
                            editDraft((p) => {
                              const tiers = [...(p.pricingPackages[activeServiceForPricing.id] || [])];
                              tiers[tIdx] = { ...tiers[tIdx], features: feats };
                              return {
                                ...p,
                                pricingPackages: {
                                  ...p.pricingPackages,
                                  [activeServiceForPricing.id]: tiers,
                                },
                              };
                            });
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 4. SOFTWARE USED EDITOR */}
          {activeTab === "software" && (
            <div className="bg-white border border-[#EBE4F4] rounded-[22px] p-6 card-shadow space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-[13.5px] text-[#5F566E]">
                  Customize Tools &amp; Software icons shown on <strong>/services</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const tool: SoftwareToolItem = {
                      id: `tool-${Date.now()}`,
                      name: "New Tool",
                      shortCode: "NT",
                      iconKey: "aitools",
                      bgClass: "from-[#7C3AED] to-[#4C1D95]",
                      textClass: "text-white",
                    };
                    editDraft((p) => ({
                      ...p,
                      softwareTools: [...p.softwareTools, tool],
                    }));
                  }}
                  className="btn-purple text-white text-[13px] font-semibold px-4 py-2 rounded-full inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus size={15} />
                  Add Tool
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {draft.softwareTools.map((tool, idx) => (
                  <div
                    key={tool.id}
                    className="rounded-xl border border-[#EAE0F6] p-3 flex items-center gap-2.5"
                  >
                    <input
                      className="flex-1 min-w-0 rounded-lg border border-[#DFD6EC] px-2.5 py-1.5 text-[13px] font-semibold"
                      value={tool.name}
                      onChange={(e) => {
                        const val = e.target.value;
                        editDraft((p) => {
                          const next = [...p.softwareTools];
                          next[idx] = { ...next[idx], name: val };
                          return { ...p, softwareTools: next };
                        });
                      }}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        editDraft((p) => ({
                          ...p,
                          softwareTools: p.softwareTools.filter((t) => t.id !== tool.id),
                        }))
                      }
                      className="text-red-500 hover:text-red-700 p-1 cursor-pointer"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. WEBSITES & APPS EDITOR */}
          {activeTab === "solutions" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-[13.5px] text-[#5F566E]">
                  Manage live websites &amp; apps shown on Homepage and <strong>/web-app</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const item: DigitalSolutionItem = {
                      id: `sol-${Date.now()}`,
                      name: "New Website",
                      kind: "Websites",
                      description: "Describe your hosted website or app.",
                      status: "Live",
                      url: "https://",
                      ctaLabel: "Visit Website",
                      gradient: "from-[#9B3BFF] via-[#7016D4] to-[#4A0896]",
                      iconName: "monitor",
                    };
                    editDraft((p) => ({
                      ...p,
                      digitalSolutions: [item, ...p.digitalSolutions],
                    }));
                  }}
                  className="btn-purple text-white text-[13px] font-semibold px-4 py-2 rounded-full inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus size={15} />
                  Add Website / App
                </button>
              </div>
              {draft.digitalSolutions.map((item, idx) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#EBE4F4] rounded-[20px] p-5 card-shadow grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
                >
                  <input
                    className="rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px] font-bold"
                    value={item.name}
                    onChange={(e) => {
                      const val = e.target.value;
                      editDraft((p) => {
                        const next = [...p.digitalSolutions];
                        next[idx] = { ...next[idx], name: val };
                        return { ...p, digitalSolutions: next };
                      });
                    }}
                  />
                  <select
                    className="rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px] bg-white"
                    value={item.kind}
                    onChange={(e) => {
                      const val = e.target.value as "Websites" | "Applications";
                      editDraft((p) => {
                        const next = [...p.digitalSolutions];
                        next[idx] = { ...next[idx], kind: val };
                        return { ...p, digitalSolutions: next };
                      });
                    }}
                  >
                    <option value="Websites">Websites</option>
                    <option value="Applications">Applications</option>
                  </select>
                  <select
                    className="rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px] bg-white"
                    value={item.status}
                    onChange={(e) => {
                      const val = e.target.value as DigitalSolutionItem["status"];
                      editDraft((p) => {
                        const next = [...p.digitalSolutions];
                        next[idx] = { ...next[idx], status: val };
                        return { ...p, digitalSolutions: next };
                      });
                    }}
                  >
                    <option value="Live">Live</option>
                    <option value="Coming Soon">Coming Soon</option>
                    <option value="Custom">Custom</option>
                  </select>
                  <input
                    className="sm:col-span-2 rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px]"
                    value={item.url || ""}
                    placeholder="Live URL"
                    onChange={(e) => {
                      const val = e.target.value;
                      editDraft((p) => {
                        const next = [...p.digitalSolutions];
                        next[idx] = { ...next[idx], url: val || undefined };
                        return { ...p, digitalSolutions: next };
                      });
                    }}
                  />
                  <input
                    className="rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px]"
                    value={item.ctaLabel}
                    onChange={(e) => {
                      const val = e.target.value;
                      editDraft((p) => {
                        const next = [...p.digitalSolutions];
                        next[idx] = { ...next[idx], ctaLabel: val };
                        return { ...p, digitalSolutions: next };
                      });
                    }}
                  />
                  <textarea
                    rows={2}
                    className="sm:col-span-2 lg:col-span-3 rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px]"
                    value={item.description}
                    onChange={(e) => {
                      const val = e.target.value;
                      editDraft((p) => {
                        const next = [...p.digitalSolutions];
                        next[idx] = { ...next[idx], description: val };
                        return { ...p, digitalSolutions: next };
                      });
                    }}
                  />
                  <div className="sm:col-span-2 lg:col-span-3 flex justify-end">
                    <button
                      type="button"
                      onClick={() =>
                        editDraft((p) => ({
                          ...p,
                          digitalSolutions: p.digitalSolutions.filter((s) => s.id !== item.id),
                        }))
                      }
                      className="text-[12px] font-semibold text-red-600 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 6. BUY STORE EDITOR (WITH MEDIA PICKER) */}
          {activeTab === "sourcecode" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[13.5px] text-[#5F566E]">
                  Manage <strong>Websites</strong>, <strong>Applications</strong>,{" "}
                  <strong>Project Files</strong> (by Software), and <strong>Prompts</strong> on{" "}
                  <Link href="/buy" className="text-[#7016D4] font-semibold underline">
                    /buy
                  </Link>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const newItem: SourceCodeItem = {
                      id: `buy-${Date.now()}`,
                      title: "New Store Product",
                      category:
                        buyAdminFilter !== "All"
                          ? (buyAdminFilter as SourceCodeItem["category"])
                          : "Websites",
                      software: buyAdminFilter === "Project Files" ? "After Effects" : undefined,
                      price: "₹499",
                      originalPrice: "₹999",
                      image: "/images/service-web.jpg",
                      description: "Describe your website, app, project file or prompt pack.",
                      techStack: ["Google Drive", "Ready to Use"],
                      deliveryType: "Google Drive",
                      demoUrl: "",
                      downloadUrl: "",
                      accessMode: "after-payment",
                    };
                    editDraft((p) => ({
                      ...p,
                      sourceCodes: [newItem, ...p.sourceCodes],
                    }));
                  }}
                  className="btn-purple text-white text-[13px] font-semibold px-4 py-2 rounded-full inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus size={15} />
                  Add Product
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {["All", "Websites", "Applications", "Project Files", "Prompts"].map((grp) => (
                  <button
                    key={grp}
                    type="button"
                    onClick={() => setBuyAdminFilter(grp)}
                    className={`px-4 py-1.5 rounded-full text-[12px] font-semibold cursor-pointer ${
                      buyAdminFilter === grp
                        ? "btn-purple text-white"
                        : "bg-white border border-[#E3D9F0] text-[#2F273E]"
                    }`}
                  >
                    {grp}
                  </button>
                ))}
              </div>

              {draft.sourceCodes
                .map((sc, idx) => ({ sc, idx }))
                .filter(
                  ({ sc }) => buyAdminFilter === "All" || sc.category === buyAdminFilter
                )
                .map(({ sc, idx }) => (
                  <div
                    key={sc.id}
                    className="bg-white border border-[#EBE4F4] rounded-[20px] p-5 card-shadow grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
                  >
                    <input
                      className="sm:col-span-2 rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px] font-bold"
                      value={sc.title}
                      onChange={(e) => {
                        const val = e.target.value;
                        editDraft((p) => {
                          const next = [...p.sourceCodes];
                          next[idx] = { ...next[idx], title: val };
                          return { ...p, sourceCodes: next };
                        });
                      }}
                    />
                    <select
                      className="rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px] bg-white font-semibold"
                      value={sc.category}
                      onChange={(e) => {
                        const val = e.target.value as SourceCodeItem["category"];
                        editDraft((p) => {
                          const next = [...p.sourceCodes];
                          next[idx] = {
                            ...next[idx],
                            category: val,
                            software:
                              val === "Project Files"
                                ? next[idx].software || "After Effects"
                                : undefined,
                          };
                          return { ...p, sourceCodes: next };
                        });
                      }}
                    >
                      <option value="Websites">Websites</option>
                      <option value="Applications">Applications</option>
                      <option value="Project Files">Project Files</option>
                      <option value="Prompts">Prompts</option>
                    </select>
                    {sc.category === "Project Files" && (
                      <select
                        className="rounded-xl border border-[#C9A4F5] px-3 py-2 text-[13px] bg-[#FAF5FF] text-[#5B14B8] font-bold"
                        value={sc.software || "After Effects"}
                        onChange={(e) => {
                          const val = e.target.value;
                          editDraft((p) => {
                            const next = [...p.sourceCodes];
                            next[idx] = { ...next[idx], software: val };
                            return { ...p, sourceCodes: next };
                          });
                        }}
                      >
                        {[
                          "After Effects",
                          "Premiere Pro",
                          "Blender",
                          "Photoshop",
                          "Illustrator",
                          "DaVinci Resolve",
                          "iClone",
                          "Character Creator",
                          "Marvelous Designer",
                          "Lumion",
                          "Unreal Engine",
                          "AI Tools",
                        ].map((sw) => (
                          <option key={sw} value={sw}>
                            Software: {sw}
                          </option>
                        ))}
                      </select>
                    )}
                    <input
                      className="rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px] font-bold"
                      value={sc.price}
                      onChange={(e) => {
                        const val = e.target.value;
                        editDraft((p) => {
                          const next = [...p.sourceCodes];
                          next[idx] = { ...next[idx], price: val };
                          return { ...p, sourceCodes: next };
                        });
                      }}
                    />
                    <select
                      className="rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px] bg-white"
                      value={sc.deliveryType}
                      onChange={(e) => {
                        const val = e.target.value as SourceCodeItem["deliveryType"];
                        editDraft((p) => {
                          const next = [...p.sourceCodes];
                          next[idx] = { ...next[idx], deliveryType: val };
                          return { ...p, sourceCodes: next };
                        });
                      }}
                    >
                      <option value="Google Drive">Google Drive</option>
                      <option value="GitHub">GitHub</option>
                      <option value="Drive & GitHub">Drive &amp; GitHub</option>
                    </select>
                    <select
                      className="rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px] bg-white"
                      value={sc.accessMode}
                      onChange={(e) => {
                        const val = e.target.value as SourceCodeItem["accessMode"];
                        editDraft((p) => {
                          const next = [...p.sourceCodes];
                          next[idx] = { ...next[idx], accessMode: val };
                          return { ...p, sourceCodes: next };
                        });
                      }}
                    >
                      <option value="after-payment">After Payment (WhatsApp)</option>
                      <option value="direct">Direct Download Link</option>
                    </select>
                    <input
                      className="sm:col-span-2 lg:col-span-3 rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px]"
                      value={sc.downloadUrl || ""}
                      placeholder="Google Drive or GitHub Download Link"
                      onChange={(e) => {
                        const val = e.target.value;
                        editDraft((p) => {
                          const next = [...p.sourceCodes];
                          next[idx] = { ...next[idx], downloadUrl: val };
                          return { ...p, sourceCodes: next };
                        });
                      }}
                    />
                    <div className="flex gap-2">
                      <input
                        className="flex-1 min-w-0 rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px]"
                        value={sc.image}
                        placeholder="Preview Image URL"
                        onChange={(e) => {
                          const val = e.target.value;
                          editDraft((p) => {
                            const next = [...p.sourceCodes];
                            next[idx] = { ...next[idx], image: val };
                            return { ...p, sourceCodes: next };
                          });
                        }}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          openMediaPicker((url) =>
                            editDraft((p) => {
                              const next = [...p.sourceCodes];
                              next[idx] = { ...next[idx], image: url };
                              return { ...p, sourceCodes: next };
                            })
                          )
                        }
                        className="btn-outline px-3 rounded-xl cursor-pointer shrink-0"
                        title="Choose from Media Library"
                      >
                        <ImageIcon size={16} />
                      </button>
                    </div>
                    <input
                      className="rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px]"
                      value={sc.demoUrl || ""}
                      placeholder="Live Demo URL (optional)"
                      onChange={(e) => {
                        const val = e.target.value;
                        editDraft((p) => {
                          const next = [...p.sourceCodes];
                          next[idx] = { ...next[idx], demoUrl: val };
                          return { ...p, sourceCodes: next };
                        });
                      }}
                    />
                    <input
                      className="rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px]"
                      value={sc.techStack.join(", ")}
                      placeholder="Tags (comma separated)"
                      onChange={(e) => {
                        const stack = e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean);
                        editDraft((p) => {
                          const next = [...p.sourceCodes];
                          next[idx] = { ...next[idx], techStack: stack };
                          return { ...p, sourceCodes: next };
                        });
                      }}
                    />
                    <textarea
                      rows={2}
                      className="sm:col-span-2 lg:col-span-3 rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px]"
                      value={sc.description}
                      onChange={(e) => {
                        const val = e.target.value;
                        editDraft((p) => {
                          const next = [...p.sourceCodes];
                          next[idx] = { ...next[idx], description: val };
                          return { ...p, sourceCodes: next };
                        });
                      }}
                    />
                    <div className="sm:col-span-2 lg:col-span-3 flex justify-end">
                      <button
                        type="button"
                        onClick={() =>
                          editDraft((p) => ({
                            ...p,
                            sourceCodes: p.sourceCodes.filter((s) => s.id !== sc.id),
                          }))
                        }
                        className="text-[12px] font-semibold text-red-600 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          )}

          {/* 7. HOMEPAGE EDITOR (WITH MEDIA PICKER) */}
          {activeTab === "homepage" && (
            <div className="bg-white border border-[#EBE4F4] rounded-[22px] p-6 card-shadow space-y-6">
              <h2 className="text-[17px] font-extrabold text-[#15111E]">
                Hero Section Text &amp; Media
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {(
                  [
                    ["eyebrowLeft", "Eyebrow Left"],
                    ["eyebrowRight", "Eyebrow Right"],
                    ["line1", "Headline Line 1"],
                    ["line2", "Headline Line 2"],
                    ["line3Prefix", "Line 3 Prefix"],
                    ["line3Highlight", "Purple Highlight Word"],
                    ["line4", "Headline Line 4"],
                    ["primaryCta", "Primary Button"],
                    ["secondaryCta", "Secondary Button"],
                  ] as const
                ).map(([key, label]) => (
                  <div key={key}>
                    <label className="text-[11.5px] font-bold text-[#5C536B] block mb-1">
                      {label}
                    </label>
                    <input
                      className="w-full rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px]"
                      value={draft.homeHero[key]}
                      onChange={(e) => {
                        const val = e.target.value;
                        editDraft((p) => ({
                          ...p,
                          homeHero: { ...p.homeHero, [key]: val },
                        }));
                      }}
                    />
                  </div>
                ))}
                <div className="sm:col-span-2 lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                  <div>
                    <label className="text-[11.5px] font-bold text-[#5C536B] block mb-1">
                      Hero Portrait Image
                    </label>
                    <div className="flex gap-2">
                      <input
                        className="flex-1 min-w-0 rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px]"
                        value={draft.homeHero.portraitImage || "/images/hero-portrait.png?v=2"}
                        onChange={(e) => {
                          const val = e.target.value;
                          editDraft((p) => ({
                            ...p,
                            homeHero: { ...p.homeHero, portraitImage: val },
                          }));
                        }}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          openMediaPicker((url) =>
                            editDraft((p) => ({
                              ...p,
                              homeHero: { ...p.homeHero, portraitImage: url },
                            }))
                          )
                        }
                        className="btn-outline px-3.5 rounded-xl text-[12px] font-bold inline-flex items-center gap-1 cursor-pointer shrink-0"
                      >
                        <ImageIcon size={15} />
                        Pick
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="text-[11.5px] font-bold text-[#5C536B] block mb-1">
                      Bottom CTA Banner Image
                    </label>
                    <div className="flex gap-2">
                      <input
                        className="flex-1 min-w-0 rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px]"
                        value={draft.ctaBanner.backgroundImage || "/images/cta-mountains.jpg"}
                        onChange={(e) => {
                          const val = e.target.value;
                          editDraft((p) => ({
                            ...p,
                            ctaBanner: { ...p.ctaBanner, backgroundImage: val },
                          }));
                        }}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          openMediaPicker((url) =>
                            editDraft((p) => ({
                              ...p,
                              ctaBanner: { ...p.ctaBanner, backgroundImage: url },
                            }))
                          )
                        }
                        className="btn-outline px-3.5 rounded-xl text-[12px] font-bold inline-flex items-center gap-1 cursor-pointer shrink-0"
                      >
                        <ImageIcon size={15} />
                        Pick
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F0EAF7]">
                <h2 className="text-[17px] font-extrabold text-[#15111E] mb-3">
                  Studio Stats Strip (5 Counters)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  {draft.stats.map((st, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-[#EAE0F6] bg-[#FAF7FE] p-3 space-y-2"
                    >
                      <input
                        className="w-full rounded-lg border border-[#DFD6EC] bg-white px-2.5 py-1.5 text-[14px] font-extrabold"
                        value={st.value}
                        onChange={(e) => {
                          const val = e.target.value;
                          editDraft((p) => {
                            const next = [...p.stats];
                            next[idx] = { ...next[idx], value: val };
                            return { ...p, stats: next };
                          });
                        }}
                      />
                      <input
                        className="w-full rounded-lg border border-[#DFD6EC] bg-white px-2.5 py-1.5 text-[12px]"
                        value={st.label}
                        onChange={(e) => {
                          const val = e.target.value;
                          editDraft((p) => {
                            const next = [...p.stats];
                            next[idx] = { ...next[idx], label: val };
                            return { ...p, stats: next };
                          });
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 8. VISION PAGE EDITOR */}
          {activeTab === "vision" && (
            <div className="bg-white border border-[#EBE4F4] rounded-[22px] p-6 card-shadow space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <input
                  className="rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px]"
                  value={draft.vision.headlinePrefix}
                  onChange={(e) => {
                    const val = e.target.value;
                    editDraft((p) => ({
                      ...p,
                      vision: { ...p.vision, headlinePrefix: val },
                    }));
                  }}
                />
                <input
                  className="rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px]"
                  value={draft.vision.headlineHighlight}
                  onChange={(e) => {
                    const val = e.target.value;
                    editDraft((p) => ({
                      ...p,
                      vision: { ...p.vision, headlineHighlight: val },
                    }));
                  }}
                />
                <textarea
                  rows={3}
                  className="sm:col-span-2 rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px]"
                  value={draft.vision.description}
                  onChange={(e) => {
                    const val = e.target.value;
                    editDraft((p) => ({
                      ...p,
                      vision: { ...p.vision, description: val },
                    }));
                  }}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {draft.vision.pillars.map((pillar, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-[#EAE0F6] bg-[#FAF7FE] p-4 space-y-2"
                  >
                    <input
                      className="w-full rounded-lg border border-[#DFD6EC] bg-white px-3 py-2 text-[13px] font-bold"
                      value={pillar.title}
                      onChange={(e) => {
                        const val = e.target.value;
                        editDraft((p) => {
                          const next = [...p.vision.pillars];
                          next[idx] = { ...next[idx], title: val };
                          return { ...p, vision: { ...p.vision, pillars: next } };
                        });
                      }}
                    />
                    <textarea
                      rows={3}
                      className="w-full rounded-lg border border-[#DFD6EC] bg-white px-3 py-2 text-[12.5px]"
                      value={pillar.description}
                      onChange={(e) => {
                        const val = e.target.value;
                        editDraft((p) => {
                          const next = [...p.vision.pillars];
                          next[idx] = { ...next[idx], description: val };
                          return { ...p, vision: { ...p.vision, pillars: next } };
                        });
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 9. INQUIRIES (SUPABASE-SYNCED) */}
          {activeTab === "inquiries" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[13px] text-[#5F566E]">
                  Live inquiries fetched from{" "}
                  <strong>{session.mode === "supabase" ? "Supabase PostgreSQL (public.inquiries)" : "Local Storage"}</strong>
                  {` (${cloudInquiries.length} total)`}.
                </p>
                <button
                  type="button"
                  disabled={inquiriesLoading}
                  onClick={() => void loadCloudInquiries()}
                  className="btn-outline px-4 py-2 rounded-full text-[12px] font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                >
                  <RefreshCw size={13} className={inquiriesLoading ? "animate-spin" : ""} />
                  Refresh Inquiries
                </button>
              </div>

              {inquiriesError && (
                <div className="text-[12.5px] font-semibold text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                  Failed to load inquiries from Supabase: {inquiriesError}
                </div>
              )}

              {inquiriesLoading && cloudInquiries.length === 0 ? (
                <div className="bg-white border border-[#EBE4F4] rounded-[22px] p-10 text-center text-[#6B6279]">
                  <Loader2 size={20} className="animate-spin mx-auto mb-2 text-[#7016D4]" />
                  Loading inquiries from Supabase…
                </div>
              ) : cloudInquiries.length === 0 ? (
                <div className="bg-white border border-[#EBE4F4] rounded-[22px] p-10 text-center text-[#6B6279]">
                  No inquiries yet.
                </div>
              ) : (
                cloudInquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className={`bg-white border rounded-[20px] p-5 card-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      inq.read ? "border-[#EBE4F4]" : "border-[#9C3CFF]"
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[15px] font-extrabold text-[#15111E]">
                          {inq.name}
                        </span>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#F3E9FF] text-[#7016D4]">
                          {inq.subject}
                        </span>
                        <span className="text-[11px] text-[#7D738E]">
                          {inq.source} · {inq.createdAt}
                        </span>
                      </div>
                      <p className="text-[12.5px] font-semibold text-[#4B425A]">
                        {inq.contact}
                      </p>
                      <p className="text-[13px] text-[#665E73]">{inq.message}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {(() => {
                        const reply = buildInquiryReplyLink(inq.contact, inq.subject);
                        if (!reply) {
                          return (
                            <span
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F3EFF8] text-[#7D738E] text-[12px] font-semibold"
                              title="Contact value is not a valid email address or phone number"
                            >
                              No Reply Link
                            </span>
                          );
                        }
                        if (reply.kind === "email") {
                          return (
                            <a
                              href={reply.href}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#EFE3FF] text-[#6414C2] text-[12px] font-bold hover:bg-[#E4D1FE] transition-colors"
                            >
                              <Mail size={14} />
                              {reply.label}
                            </a>
                          );
                        }
                        return (
                          <a
                            href={reply.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#E8FAF0] text-[#15803D] text-[12px] font-bold hover:bg-[#D1F5E0] transition-colors"
                          >
                            <MessageCircle size={14} />
                            {reply.label}
                          </a>
                        );
                      })()}
                      {!inq.read && (
                        <button
                          type="button"
                          disabled={inquiryBusyId === inq.id}
                          onClick={async () => {
                            setInquiriesError(null);
                            setInquiryBusyId(inq.id);
                            try {
                              const res = await markInquiryReadInCloud(inq.id, true);
                              if (!res.ok) {
                                setInquiriesError(
                                  `Could not mark inquiry as read: ${res.error || "Unknown error"}`
                                );
                                showToast("Failed to update inquiry.");
                                return;
                              }
                              setCloudInquiries((prev) =>
                                prev.map((i) =>
                                  i.id === inq.id ? { ...i, read: true } : i
                                )
                              );
                              showToast("Marked as read.");
                            } finally {
                              setInquiryBusyId(null);
                            }
                          }}
                          className="btn-outline px-3 py-2 rounded-full text-[12px] font-semibold cursor-pointer disabled:opacity-50"
                        >
                          Mark Read
                        </button>
                      )}
                      <button
                        type="button"
                        disabled={inquiryBusyId === inq.id}
                        onClick={async () => {
                          if (!window.confirm(`Delete inquiry from "${inq.name}"?`)) {
                            return;
                          }
                          setInquiriesError(null);
                          setInquiryBusyId(inq.id);
                          try {
                            const res = await deleteInquiryInCloud(inq.id);
                            if (!res.ok) {
                              setInquiriesError(
                                `Could not delete inquiry: ${res.error || "Unknown error"}`
                              );
                              showToast("Failed to delete inquiry.");
                              return;
                            }
                            setCloudInquiries((prev) =>
                              prev.filter((i) => i.id !== inq.id)
                            );
                            showToast("Inquiry deleted.");
                          } finally {
                            setInquiryBusyId(null);
                          }
                        }}
                        className="text-red-500 p-2 hover:bg-red-50 rounded-full cursor-pointer disabled:opacity-50"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* 10. MEDIA LIBRARY (SUPABASE STORAGE) */}
          {activeTab === "media" && (
            <MediaLibraryPanel onNotify={(msg) => showToast(msg)} />
          )}

          {/* 11. SETTINGS & SECURITY */}
          {activeTab === "settings" && (
            <div className="space-y-6">
              {/* Cloud Connection & Safe Migration Card */}
              <div className="bg-white border border-[#EBE4F4] rounded-[22px] p-6 card-shadow space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-[#F3E9FF] text-[#7016D4] flex items-center justify-center">
                      <Database size={20} />
                    </span>
                    <div>
                      <h2 className="text-[17px] font-extrabold text-[#15111E]">
                        Supabase Cloud &amp; Security
                      </h2>
                      <p className="text-[12px] text-[#665E73]">
                        {isSupabaseConfigured
                          ? `Signed in as ${session.email}${lastSyncedAt ? ` · Last synced ${new Date(lastSyncedAt).toLocaleString("en-IN")}` : ""}`
                          : "Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local to enable Cloud Auth, PostgreSQL & Storage."}
                      </p>
                    </div>
                  </div>

                  {session.mode === "supabase" && (
                    <button
                      type="button"
                      onClick={() => void signOut()}
                      className="btn-outline px-4 py-2 rounded-full text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <LogOut size={14} />
                      Sign Out
                    </button>
                  )}
                </div>

                {isSupabaseConfigured && (
                  <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#F0EAF7]">
                    <button
                      type="button"
                      disabled={migrating}
                      onClick={() => void handleMigrateToSupabase()}
                      className="btn-purple text-white text-[13px] font-semibold px-5 py-2.5 rounded-full inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                    >
                      {migrating ? (
                        <Loader2 size={14} className="animate-spin" />
                      ) : (
                        <Database size={14} />
                      )}
                      Migrate localStorage → Supabase
                    </button>
                    <button
                      type="button"
                      onClick={() => void refreshFromCloud(true)}
                      className="btn-outline text-[#1D162B] text-[13px] font-semibold px-5 py-2.5 rounded-full inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <RefreshCw size={14} />
                      Pull Latest from Cloud
                    </button>
                  </div>
                )}
              </div>

              {/* Brand & Contact Info */}
              <div className="bg-white border border-[#EBE4F4] rounded-[22px] p-6 card-shadow space-y-4">
                <h2 className="text-[17px] font-extrabold text-[#15111E]">
                  Brand &amp; Contact Info
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {(
                    [
                      ["location", "Location / Address"],
                      ["whatsapp", "Phone / WhatsApp"],
                      ["email", "Email Address"],
                    ] as const
                  ).map(([key, label]) => (
                    <div key={key}>
                      <label className="text-[11.5px] font-bold text-[#5C536B] block mb-1">
                        {label}
                      </label>
                      <input
                        className="w-full rounded-xl border border-[#DFD6EC] px-3 py-2 text-[13px]"
                        value={draft.brand[key]}
                        onChange={(e) => {
                          const val = e.target.value;
                          editDraft((p) => ({
                            ...p,
                            brand: { ...p.brand, [key]: val },
                          }));
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* JSON Backup & Reset */}
              <div className="bg-white border border-[#EBE4F4] rounded-[22px] p-6 card-shadow space-y-4">
                <h2 className="text-[17px] font-extrabold text-[#15111E]">
                  JSON Backup &amp; Restore
                </h2>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => void handleSaveAll()}
                    className="bg-[#16A34A] text-white text-[13px] font-bold px-5 py-2.5 rounded-full inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Save size={15} />
                    Save Changes
                  </button>
                  <button
                    type="button"
                    onClick={handleExport}
                    className="btn-purple text-white text-[13px] font-semibold px-5 py-2.5 rounded-full inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download size={15} />
                    Export JSON Backup
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="btn-outline text-[#1D162B] text-[13px] font-semibold px-5 py-2.5 rounded-full inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Upload size={15} />
                    Import JSON Backup
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/json"
                    className="hidden"
                    onChange={handleImportFile}
                  />
                  <button
                    type="button"
                    disabled={resetting}
                    onClick={async () => {
                      const confirmMsg = isSupabaseConfigured
                        ? "This will overwrite public website content in Supabase Cloud with default starter content (your inquiries and uploaded Media Library files will be preserved). We strongly recommend exporting a JSON backup first. Continue?"
                        : "Reset all local edits back to default website content?";
                      if (!window.confirm(confirmMsg)) return;
                      setSettingsError(null);
                      setResetting(true);
                      try {
                        const res = await resetToDefault();
                        if (!res.ok) {
                          setSettingsError(
                            `Reset failed — existing content was not cleared (${res.error || "Unknown error"}).`
                          );
                          showToast("Reset failed.");
                          return;
                        }
                        setHasUnsavedChanges(false);
                        showToast(
                          res.mode === "cloud"
                            ? "Default content saved to Supabase Cloud!"
                            : "Reset to local defaults!"
                        );
                      } finally {
                        setResetting(false);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-red-200 bg-red-50 text-red-600 text-[13px] font-semibold cursor-pointer disabled:opacity-60"
                  >
                    {resetting ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <RotateCcw size={14} />
                    )}
                    Reset to Default
                  </button>
                </div>
                {settingsError && (
                  <p className="text-[12.5px] font-semibold text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
                    {settingsError}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Floating Bottom Save Reminder */}
          {hasUnsavedChanges && (
            <div className="sticky bottom-4 z-30 flex items-center justify-between gap-4 rounded-2xl bg-[#1C0B38] text-white px-5 py-3.5 shadow-[0_18px_40px_rgba(18,6,38,0.45)]">
              <p className="text-[13px] font-semibold">
                You have unsaved edits. Save to publish live{isSupabaseConfigured ? " to Supabase Cloud" : ""}.
              </p>
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleSaveAll()}
                className="bg-[#22C55E] hover:bg-[#16A34A] text-white text-[13px] font-bold px-5 py-2 rounded-full inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                Save Changes
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Reusable Media Picker Modal */}
      <MediaPickerModal
        open={Boolean(mediaPickerCallback)}
        onClose={() => setMediaPickerCallback(null)}
        onSelect={(url) => {
          mediaPickerCallback?.(url);
          setMediaPickerCallback(null);
          showToast("Media selected! Click Save Changes.");
        }}
      />
    </div>
  );
}
