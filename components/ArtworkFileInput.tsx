"use client";

import { useEffect, useRef, useState, DragEvent } from "react";

interface ArtworkFileInputProps {
  file: File | null;
  onChange: (file: File | null) => void;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function ArtworkFileInput({ file, onChange }: ArtworkFileInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [file]);

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(false);

    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile && droppedFile.type.startsWith("image/")) {
      onChange(droppedFile);
    }
  }

  return (
    <div>
      <label className="block font-mono text-xs text-zinc-400">
        Artwork Image
      </label>

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/avif"
        onChange={(e) => onChange(e.target.files?.[0] ?? null)}
        className="sr-only"
      />

      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`mt-1.5 cursor-pointer rounded-lg border border-dashed p-4 transition ${
          isDragging
            ? "border-white/40 bg-[#1e1e1e]"
            : "border-white/15 bg-[#0d0d0d] hover:border-white/25 hover:bg-[#121212]"
        }`}
      >
        {file && previewUrl ? (
          <div className="flex items-center gap-4">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md border border-white/10 bg-zinc-900">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewUrl}
                alt={file.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate font-mono text-xs font-medium text-white">
                {file.name}
              </p>
              <p className="mt-0.5 text-[11px] text-zinc-400">
                {formatFileSize(file.size)} · Ready to upload
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  inputRef.current?.click();
                }}
                className="rounded-md border border-white/15 bg-[#2a2a2a] px-2.5 py-1 text-[11px] text-zinc-200 transition hover:bg-[#363636]"
              >
                Replace
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange(null);
                }}
                aria-label="Remove selected image"
                className="rounded-md border border-white/10 px-2.5 py-1 text-[11px] text-zinc-400 transition hover:border-white/20 hover:text-white"
              >
                Remove
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-4 text-center">
            <div className="flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-[#1a1a1a] font-mono text-sm text-zinc-300">
              ↑
            </div>
            <p className="mt-2.5 text-xs font-medium text-zinc-200">
              Drop a high-res image here, or{" "}
              <span className="underline decoration-white/30 underline-offset-4">
                browse files
              </span>
            </p>
            <p className="mt-1 font-mono text-[11px] text-zinc-500">
              PNG, JPG, WEBP, or AVIF
            </p>
          </div>
        )}
      </div>
    </div>
  );
}