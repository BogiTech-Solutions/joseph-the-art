"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { deleteArtwork, type Artwork } from "@/app/actions/artworks";
import UploadArtworkForm from "@/components/UploadArtworkForm";

interface AdminArtworkManagerProps {
  initialArtworks: Artwork[];
}

export default function AdminArtworkManager({
  initialArtworks,
}: AdminArtworkManagerProps) {
  const router = useRouter();
  const [artworks, setArtworks] = useState<Artwork[]>(initialArtworks);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  useEffect(() => {
    setArtworks(initialArtworks);
  }, [initialArtworks]);

  useEffect(() => {
    if (!isModalOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setIsModalOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen]);

  function handleCreated(created: Artwork) {
    setArtworks((prev) => [created, ...prev]);
    setIsModalOpen(false);
    router.refresh();
  }

  async function handleDelete(artwork: Artwork) {
    setDeleteError(null);
    const confirmed = window.confirm(
      `Delete "${artwork.title}"? This will remove it from your portfolio.`
    );
    if (!confirmed) return;

    setDeletingId(artwork.id);
    try {
      await deleteArtwork(artwork.id);
      setArtworks((prev) => prev.filter((item) => item.id !== artwork.id));
      router.refresh();
    } catch (err) {
      setDeleteError(
        err instanceof Error ? err.message : "Failed to delete artwork."
      );
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-mono text-2xl font-medium text-white">
            Artworks
          </h1>
          <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
            {artworks.length} {artworks.length === 1 ? "piece" : "pieces"} saved in Neon.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="rounded-md border border-white/20 bg-[#2a2a2a] px-4 py-2 font-mono text-xs font-medium text-white transition hover:border-white/30 hover:bg-[#363636]"
        >
          + Upload Artwork
        </button>
      </div>

      {deleteError && (
        <p className="mt-4 text-xs text-red-400">{deleteError}</p>
      )}

      {artworks.length === 0 ? (
        <div className="mt-8 rounded-lg border border-white/8 bg-[#141414] p-10 text-center">
          <p className="font-mono text-sm text-zinc-300">No artworks yet</p>
          <p className="mt-1 text-xs text-zinc-500">
            Click &ldquo;+ Upload Artwork&rdquo; to add your first piece.
          </p>
        </div>
      ) : (
        <div className="mt-8 divide-y divide-white/[0.07] overflow-hidden rounded-lg border border-white/8 bg-[#141414]">
          {artworks.map((artwork) => {
            const isDeleting = deletingId === artwork.id;
            return (
              <div
                key={artwork.id}
                className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-4 sm:items-center">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md border border-white/10 bg-zinc-900">
                    <Image
                      src={artwork.image_url}
                      alt={artwork.title}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>

                  <div className="min-w-0">
                    <h2 className="truncate font-mono text-sm font-medium text-white">
                      {artwork.title}
                    </h2>
                    <p className="mt-1 line-clamp-2 text-xs text-zinc-400">
                      {artwork.description}
                    </p>
                    <a
                      href={artwork.image_url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1.5 inline-block truncate font-mono text-[11px] text-zinc-500 hover:text-zinc-300"
                    >
                      {artwork.image_url}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={isDeleting}
                  onClick={() => handleDelete(artwork)}
                  className="self-start rounded-md border border-white/10 bg-[#0d0d0d] px-3 py-1.5 font-mono text-xs text-zinc-400 transition hover:border-red-500/40 hover:text-red-400 disabled:opacity-50 sm:self-center"
                >
                  {isDeleting ? "Deleting..." : "Delete"}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="upload-modal-title"
          onClick={() => setIsModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-lg border border-white/15 bg-[#141414] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/8 pb-4">
              <div>
                <p className="font-script text-xl text-zinc-300">Studio Upload</p>
                <h2
                  id="upload-modal-title"
                  className="font-mono text-base font-medium text-white"
                >
                  New Artwork
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close modal"
                className="rounded-md border border-white/10 px-2.5 py-1 font-mono text-xs text-zinc-400 transition hover:border-white/20 hover:text-white"
              >
                ESC
              </button>
            </div>

            <div className="mt-4">
              <UploadArtworkForm onSuccess={handleCreated} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}