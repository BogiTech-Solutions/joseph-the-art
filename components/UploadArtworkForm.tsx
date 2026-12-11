"use client";

import { useState, FormEvent } from "react";
import { createArtwork, type Artwork } from "@/app/actions/artworks";
import ArtworkFileInput from "@/components/ArtworkFileInput";

interface UploadArtworkFormProps {
  onSuccess?: (artwork: Artwork) => void;
}

export default function UploadArtworkForm({ onSuccess }: UploadArtworkFormProps) {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedUrl, setSavedUrl] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSavedUrl(null);

    if (!file) {
      setError("Please select an artwork image first.");
      return;
    }

    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

    if (!cloudName || !uploadPreset) {
      setError("Cloudinary environment variables are missing.");
      return;
    }

    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", uploadPreset);
      formData.append("folder", "artist-portfolio");

      const uploadRes = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      if (!uploadRes.ok) {
        throw new Error("Cloudinary image upload failed.");
      }

      const uploadData = await uploadRes.json();
      const imageUrl: string = uploadData.secure_url;

      const created: Artwork = await createArtwork({
        title,
        description,
        image_url: imageUrl,
        id: 0,
        created_at: ""
      });

      setSavedUrl(imageUrl);
      setTitle("");
      setDescription("");
      setFile(null);
      onSuccess?.(created);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left">
      <div>
        <label className="block font-mono text-xs text-zinc-400">Title</label>
        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Velvet Hour V"
          className="mt-1 w-full rounded-md border border-white/15 bg-[#0d0d0d] px-3 py-2 text-sm text-white"
        />
      </div>

      <div>
        <label className="block font-mono text-xs text-zinc-400">Description</label>
        <textarea
          required
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Evening light across textured linen and dark umber shadows."
          className="mt-1 w-full rounded-md border border-white/15 bg-[#0d0d0d] px-3 py-2 text-sm text-white"
        />
      </div>

      <ArtworkFileInput file={file} onChange={setFile} />

      {error && <p className="text-xs text-red-400">{error}</p>}
      {savedUrl && (
        <p className="text-xs text-emerald-400">
          Uploaded and saved: {savedUrl}
        </p>
      )}

      <div className="pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="rounded-md border border-white/20 bg-[#2a2a2a] px-4 py-2 font-mono text-xs font-medium text-white hover:bg-[#363636] disabled:opacity-50"
        >
          {submitting ? "Uploading..." : "Upload & Save"}
        </button>
      </div>
    </form>
  );
}