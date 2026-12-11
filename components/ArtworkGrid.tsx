import Image from "next/image";
import type { Artwork } from "@/app/actions/artworks";

interface ArtworkGridProps {
  artworks: Artwork[];
}

export default function ArtworkGrid({ artworks }: ArtworkGridProps) {
  if (artworks.length === 0) {
    return (
      <div className="mt-10 rounded-lg border border-white/8 bg-[#141414] p-10 text-center">
        <p className="font-mono text-sm text-zinc-300">No artworks yet</p>
        <p className="mt-1 text-xs text-zinc-500">
          Upload a piece from /admin to display it here.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-10 grid grid-cols-1 gap-6 text-left sm:grid-cols-2 lg:grid-cols-3">
      {artworks.map((artwork) => (
        <article
          key={artwork.id}
          className="group overflow-hidden rounded-lg border border-white/8 bg-[#141414] transition hover:border-white/20"
        >
          <div className="relative aspect-4/5 w-full overflow-hidden bg-zinc-900">
            <Image
              src={artwork.image_url}
              alt={artwork.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition duration-500 group-hover:scale-[1.03]"
            />
          </div>

          <div className="p-4">
            <h3 className="font-mono text-sm font-medium text-white">
              {artwork.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
              {artwork.description}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}