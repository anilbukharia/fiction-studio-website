"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  UploadCloud,
  Copy,
  Check,
  Trash2,
  RefreshCw,
  Image as ImageIcon,
  Film,
  Loader2,
  CloudOff,
} from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { getSupabaseConfig, SUPABASE_MEDIA_BUCKET } from "@/lib/supabase/env";

export interface MediaAssetRow {
  id: string;
  file_name: string;
  storage_path: string;
  public_url: string;
  mime_type: string;
  media_type: "image" | "video";
  size_bytes: number;
  created_at: string;
}

const MAX_MEDIA_BYTES = 50 * 1024 * 1024; // 50 MB
const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "video/mp4",
  "video/webm",
  "video/quicktime",
]);

function validateMediaFile(file: File): string | null {
  const lowerName = file.name.toLowerCase();
  if (lowerName.endsWith(".svg") || file.type === "image/svg+xml") {
    return `"${file.name}" rejected: SVG uploads are disabled for security. Use PNG, JPG, or WebP.`;
  }
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return `"${file.name}" rejected: Unsupported file type (${file.type || "unknown"}). Allowed: JPG, PNG, WebP, GIF, MP4, WebM, MOV.`;
  }
  if (file.size > MAX_MEDIA_BYTES) {
    return `"${file.name}" rejected: File exceeds the 50 MB limit.`;
  }
  return null;
}

const BUILTIN_IMAGES = [
  { name: "Hero Portrait (Side)", url: "/images/hero-portrait.png" },
  { name: "Hero Portrait (Front)", url: "/images/hero-portrait%20front%20facing.png" },
  { name: "VFX Warrior", url: "/images/vfx-warrior.jpg" },
  { name: "Wedding Video", url: "/images/video-wedding.jpg" },
  { name: "AI Astronaut", url: "/images/ai-astronaut.jpg" },
  { name: "Home Design Villa", url: "/images/home-design.jpg" },
  { name: "Photo Editing Split", url: "/images/service-photo.jpg" },
  { name: "Video Editor Studio", url: "/images/service-video-edit.jpg" },
  { name: "Motion Graphics", url: "/images/service-motion.jpg" },
  { name: "3D Character Bust", url: "/images/service-3d.jpg" },
  { name: "App Development", url: "/images/service-app.jpg" },
  { name: "Website Development", url: "/images/service-web.jpg" },
  { name: "Mountain Sunset Banner", url: "/images/cta-mountains.jpg" },
];

interface MediaLibraryPanelProps {
  pickerMode?: boolean;
  onSelect?: (url: string) => void;
  onNotify?: (msg: string) => void;
}

export function MediaLibraryPanel({
  pickerMode = false,
  onSelect,
  onNotify,
}: MediaLibraryPanelProps) {
  const { isConfigured } = getSupabaseConfig();
  const [assets, setAssets] = useState<MediaAssetRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [filter, setFilter] = useState<"all" | "image" | "video" | "builtin">(
    isConfigured ? "all" : "builtin"
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const uploadRef = useRef<HTMLInputElement>(null);
  const replaceRef = useRef<HTMLInputElement>(null);
  const [replacingAsset, setReplacingAsset] = useState<MediaAssetRow | null>(null);

  const loadAssets = useCallback(async () => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    setLoading(true);
    setError(null);
    try {
      const { data, error: dbErr } = await supabase
        .from("media_assets")
        .select("*")
        .order("created_at", { ascending: false });

      if (dbErr) {
        setError(dbErr.message);
        return;
      }
      setAssets((data as MediaAssetRow[]) || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isConfigured) {
      void loadAssets();
    }
  }, [isConfigured, loadAssets]);

  const handleUploadFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setError("Connect Supabase (.env.local) to upload files to Cloud Storage.");
      return;
    }

    setUploading(true);
    setError(null);
    try {
      for (const file of Array.from(files)) {
        const validationError = validateMediaFile(file);
        if (validationError) {
          throw new Error(validationError);
        }
      }
      const { data: userData } = await supabase.auth.getUser();
      for (const file of Array.from(files)) {
        const isVideo = file.type.startsWith("video/");
        const mediaType: "image" | "video" = isVideo ? "video" : "image";
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
        const storagePath = `${mediaType}s/${Date.now()}-${safeName}`;

        const { error: storageErr } = await supabase.storage
          .from(SUPABASE_MEDIA_BUCKET)
          .upload(storagePath, file, {
            contentType: file.type,
            upsert: false,
          });

        if (storageErr) {
          throw new Error(storageErr.message);
        }

        const { data: urlData } = supabase.storage
          .from(SUPABASE_MEDIA_BUCKET)
          .getPublicUrl(storagePath);

        const { error: metaErr } = await supabase.from("media_assets").insert({
          file_name: file.name,
          storage_path: storagePath,
          public_url: urlData.publicUrl,
          mime_type: file.type,
          media_type: mediaType,
          size_bytes: file.size,
          uploaded_by: userData?.user?.id || null,
        });

        if (metaErr) {
          // Roll back orphaned Storage upload if database metadata insert fails
          await supabase.storage.from(SUPABASE_MEDIA_BUCKET).remove([storagePath]);
          throw new Error(`Metadata save failed (upload rolled back): ${metaErr.message}`);
        }
      }
      await loadAssets();
      onNotify?.("Media uploaded to Supabase Storage!");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      if (uploadRef.current) uploadRef.current.value = "";
    }
  };

  const handleReplaceFile = async (files: FileList | null) => {
    const target = replacingAsset;
    if (!files || !files[0] || !target) return;
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setError("Connect Supabase (.env.local) to replace cloud media.");
      return;
    }

    const file = files[0];
    const validationError = validateMediaFile(file);
    if (validationError) {
      setError(validationError);
      setReplacingAsset(null);
      if (replaceRef.current) replaceRef.current.value = "";
      return;
    }
    setUploading(true);
    setError(null);
    let uploadedNewPath: string | null = null;
    try {
      // Upload to a fresh path matching the new MIME type & extension so the
      // existing file is never overwritten or lost if upload or DB update fails.
      const newMediaType: "image" | "video" = file.type.startsWith("video/")
        ? "video"
        : "image";
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const newStoragePath = `${newMediaType}s/${Date.now()}-${safeName}`;

      const { error: storageErr } = await supabase.storage
        .from(SUPABASE_MEDIA_BUCKET)
        .upload(newStoragePath, file, {
          contentType: file.type,
          upsert: false,
        });
      if (storageErr) throw new Error(`Replacement upload failed: ${storageErr.message}`);
      uploadedNewPath = newStoragePath;

      const { data: urlData } = supabase.storage
        .from(SUPABASE_MEDIA_BUCKET)
        .getPublicUrl(newStoragePath);

      const { error: updateErr } = await supabase
        .from("media_assets")
        .update({
          file_name: file.name,
          storage_path: newStoragePath,
          public_url: urlData.publicUrl,
          mime_type: file.type,
          media_type: newMediaType,
          size_bytes: file.size,
        })
        .eq("id", target.id);

      if (updateErr) {
        // Roll back newly uploaded file so existing DB row & original file remain intact
        await supabase.storage.from(SUPABASE_MEDIA_BUCKET).remove([newStoragePath]);
        throw new Error(`Replacement database update failed: ${updateErr.message}`);
      }

      // Only remove the old file after the new file & database record succeed
      let cleanupWarning: string | null = null;
      if (target.storage_path && target.storage_path !== newStoragePath) {
        const { error: removeOldErr } = await supabase.storage
          .from(SUPABASE_MEDIA_BUCKET)
          .remove([target.storage_path]);
        if (removeOldErr) {
          cleanupWarning = `Replaced successfully, but old file cleanup failed: ${removeOldErr.message}`;
        }
      }

      setReplacingAsset(null);
      await loadAssets();
      if (cleanupWarning) {
        setError(cleanupWarning);
      } else {
        onNotify?.("Media file replaced!");
      }
    } catch (err) {
      if (uploadedNewPath && err instanceof Error && !err.message.includes("database update failed")) {
        await supabase.storage.from(SUPABASE_MEDIA_BUCKET).remove([uploadedNewPath]);
      }
      setError(err instanceof Error ? err.message : "Replace failed.");
    } finally {
      setUploading(false);
      if (replaceRef.current) replaceRef.current.value = "";
    }
  };

  const handleDelete = async (asset: MediaAssetRow) => {
    if (!window.confirm(`Delete "${asset.file_name}" from Cloud Storage?`)) return;
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setError("Connect Supabase (.env.local) to delete cloud media.");
      return;
    }

    setDeletingId(asset.id);
    setError(null);
    try {
      const { error: storageErr } = await supabase.storage
        .from(SUPABASE_MEDIA_BUCKET)
        .remove([asset.storage_path]);
      if (storageErr) {
        throw new Error(`Storage delete failed: ${storageErr.message}`);
      }

      const { error: dbErr } = await supabase
        .from("media_assets")
        .delete()
        .eq("id", asset.id);
      if (dbErr) {
        throw new Error(
          `File removed from storage, but database record delete failed: ${dbErr.message}`
        );
      }

      await loadAssets();
      onNotify?.("Media deleted.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleCopy = (id: string, url: string) => {
    void navigator.clipboard.writeText(url);
    setCopiedId(id);
    onNotify?.("URL copied to clipboard!");
    setTimeout(() => setCopiedId(null), 1800);
  };

  const formatBytes = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const filteredCloud =
    filter === "all"
      ? assets
      : assets.filter((a) => a.media_type === filter);

  return (
    <div className="space-y-5">
      {/* Upload Zone */}
      {isConfigured ? (
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            void handleUploadFiles(e.dataTransfer.files);
          }}
          className="rounded-[22px] border-2 border-dashed border-[#CEB2F2] bg-gradient-to-br from-[#FAF7FE] to-white p-6 text-center"
        >
          <span className="w-12 h-12 mx-auto rounded-2xl bg-[#EFE2FF] text-[#7016D4] flex items-center justify-center mb-3">
            {uploading ? (
              <Loader2 size={24} className="animate-spin" />
            ) : (
              <UploadCloud size={24} />
            )}
          </span>
          <h3 className="text-[15.5px] font-extrabold text-[#15111E]">
            {uploading ? "Uploading to Supabase Storage…" : "Upload Images or Videos"}
          </h3>
          <p className="text-[12.5px] text-[#6A6178] mt-1">
            Drag &amp; drop files here or click below (JPG, PNG, WebP, GIF, MP4, WebM · max 50 MB).
          </p>
          <div className="mt-4">
            <button
              type="button"
              disabled={uploading}
              onClick={() => uploadRef.current?.click()}
              className="btn-purple text-white text-[13px] font-semibold px-5 py-2.5 rounded-full inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <UploadCloud size={15} />
              Choose Files
            </button>
            <input
              ref={uploadRef}
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,video/quicktime"
              className="hidden"
              onChange={(e) => void handleUploadFiles(e.target.files)}
            />
            <input
              ref={replaceRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,video/quicktime"
              className="hidden"
              onChange={(e) => void handleReplaceFile(e.target.files)}
            />
          </div>
        </div>
      ) : (
        <div className="rounded-[22px] border border-[#E6DCF5] bg-[#FAF7FE] p-5 flex items-start gap-3">
          <CloudOff size={22} className="text-[#7016D4] shrink-0 mt-0.5" />
          <div className="text-[13px] text-[#4E455D]">
            <p className="font-extrabold text-[#15111E]">
              Supabase Storage is not connected yet
            </p>
            <p className="mt-0.5">
              Add your <code className="bg-white px-1.5 py-0.5 rounded border">.env.local</code>{" "}
              Supabase keys and run <code className="bg-white px-1.5 py-0.5 rounded border">001_fiction_studio_admin.sql</code>{" "}
              to upload cloud images &amp; videos. You can still browse and reuse all built-in studio assets below!
            </p>
          </div>
        </div>
      )}

      {error && (
        <p className="text-[12.5px] font-semibold text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
          {error}
        </p>
      )}

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["all", "Cloud All"],
              ["image", "Images"],
              ["video", "Videos"],
              ["builtin", "Built-in Assets"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`px-4 py-1.5 rounded-full text-[12px] font-semibold cursor-pointer ${
                filter === key
                  ? "btn-purple text-white"
                  : "bg-white border border-[#E3D9F0] text-[#2F273E]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {isConfigured && filter !== "builtin" && (
          <button
            type="button"
            onClick={() => void loadAssets()}
            className="btn-outline px-3.5 py-1.5 rounded-full text-[12px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        )}
      </div>

      {/* Built-in Local Studio Images */}
      {filter === "builtin" && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {BUILTIN_IMAGES.map((img) => (
            <div
              key={img.url}
              className="bg-white border border-[#EBE4F4] rounded-2xl overflow-hidden card-shadow flex flex-col justify-between"
            >
              <div className="aspect-[16/10] bg-[#1D1529] overflow-hidden">
                <img
                  src={img.url}
                  alt={img.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3 space-y-2">
                <p className="text-[12px] font-bold text-[#15111E] truncate">
                  {img.name}
                </p>
                <div className="flex items-center gap-1.5">
                  {pickerMode && onSelect ? (
                    <button
                      type="button"
                      onClick={() => onSelect(img.url)}
                      className="btn-purple flex-1 text-white text-[11.5px] font-bold py-1.5 rounded-full cursor-pointer"
                    >
                      Use Image
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleCopy(img.url, img.url)}
                      className="btn-outline flex-1 text-[11.5px] font-semibold py-1.5 rounded-full inline-flex items-center justify-center gap-1 cursor-pointer"
                    >
                      {copiedId === img.url ? <Check size={12} /> : <Copy size={12} />}
                      {copiedId === img.url ? "Copied" : "Copy Path"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Cloud Storage Assets */}
      {filter !== "builtin" && (
        <>
          {loading ? (
            <div className="py-12 text-center text-[#6A6178] text-[13px] font-semibold">
              <Loader2 size={20} className="animate-spin mx-auto mb-2 text-[#7016D4]" />
              Loading cloud media…
            </div>
          ) : filteredCloud.length === 0 ? (
            <div className="rounded-2xl border border-[#EBE4F4] bg-white p-10 text-center text-[#6B6279] text-[13px]">
              {isConfigured
                ? "No cloud media uploaded yet. Upload your first image or video above!"
                : "Connect Supabase to view cloud media. Switch to Built-in Assets to reuse existing studio photos."}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredCloud.map((asset) => (
                <div
                  key={asset.id}
                  className="bg-white border border-[#EBE4F4] rounded-2xl overflow-hidden card-shadow flex flex-col justify-between"
                >
                  <div className="relative aspect-[16/10] bg-[#160F24] overflow-hidden">
                    {asset.media_type === "video" ? (
                      <video
                        src={asset.public_url}
                        controls
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src={asset.public_url}
                        alt={asset.file_name}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <span className="absolute left-2 top-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/60 text-white text-[10px] font-bold">
                      {asset.media_type === "video" ? (
                        <Film size={10} />
                      ) : (
                        <ImageIcon size={10} />
                      )}
                      {asset.media_type}
                    </span>
                  </div>

                  <div className="p-3 space-y-2">
                    <div>
                      <p className="text-[12px] font-bold text-[#15111E] truncate">
                        {asset.file_name}
                      </p>
                      <p className="text-[10.5px] text-[#7B728A]">
                        {formatBytes(asset.size_bytes)}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {pickerMode && onSelect ? (
                        <button
                          type="button"
                          onClick={() => onSelect(asset.public_url)}
                          className="btn-purple w-full text-white text-[11.5px] font-bold py-1.5 rounded-full cursor-pointer"
                        >
                          Select Media
                        </button>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => handleCopy(asset.id, asset.public_url)}
                            className="btn-outline flex-1 text-[11px] font-semibold py-1.5 px-2 rounded-full inline-flex items-center justify-center gap-1 cursor-pointer"
                          >
                            {copiedId === asset.id ? <Check size={11} /> : <Copy size={11} />}
                            {copiedId === asset.id ? "Copied" : "Copy"}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setReplacingAsset(asset);
                              replaceRef.current?.click();
                            }}
                            className="btn-outline text-[11px] font-semibold py-1.5 px-2 rounded-full cursor-pointer"
                            title="Replace file"
                          >
                            <RefreshCw size={11} />
                          </button>
                          <button
                            type="button"
                            disabled={deletingId === asset.id}
                            onClick={() => void handleDelete(asset)}
                            className="text-red-500 hover:bg-red-50 p-1.5 rounded-full cursor-pointer disabled:opacity-50"
                            title="Delete"
                          >
                            {deletingId === asset.id ? (
                              <Loader2 size={13} className="animate-spin" />
                            ) : (
                              <Trash2 size={13} />
                            )}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
