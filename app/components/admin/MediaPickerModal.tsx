"use client";

import React from "react";
import { X } from "lucide-react";
import { MediaLibraryPanel } from "./MediaLibraryPanel";

interface MediaPickerModalProps {
  open: boolean;
  onClose: () => void;
  onSelect: (url: string) => void;
}

export function MediaPickerModal({ open, onClose, onSelect }: MediaPickerModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#120A1E]/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Choose Media"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[88vh] flex flex-col bg-white rounded-[26px] shadow-[0_30px_80px_rgba(12,4,28,0.45)] overflow-hidden animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#ECE5F5] flex items-center justify-between">
          <div>
            <h2 className="text-[19px] font-extrabold text-[#15111E]">
              Choose from Media Library
            </h2>
            <p className="text-[12px] text-[#6A6178]">
              Upload new cloud media or pick any existing asset to reuse.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close media picker"
            className="w-9 h-9 rounded-full bg-[#F5EFFC] text-[#352C44] flex items-center justify-center hover:bg-[#E7D8FA] cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          <MediaLibraryPanel
            pickerMode
            onSelect={(url) => {
              onSelect(url);
              onClose();
            }}
          />
        </div>
      </div>
    </div>
  );
}
