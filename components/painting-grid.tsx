"use client";

import { useState } from "react";
import Image from "next/image";

export type PaintingStatus = "Available" | "Sold" | "Commissioned";

export interface Painting {
  id: string;
  title: string;
  series: "Nocturnes" | "Still Lifes" | "Studies";
  year: number;
  medium: string;
  dimensions: string;
  status: PaintingStatus;
  imageSrc: string;
}

const PAINTINGS: Painting[] = [
  {
    id: "velvet-hour-iv",
    title: "Velvet Hour IV",
    series: "Nocturnes",
    year: 2026,
    medium: "Oil on linen",
    dimensions: "120 × 90 cm",
    status: "Available",
    imageSrc: "/paintings/velvet-hour-iv.jpg",
  },
  {
    id: "window-at-dusk",
    title: "Window at Dusk",
    series: "Nocturnes",
    year: 2025,
    medium: "Oil on canvas",
    dimensions: "100 × 80 cm",
    status: "Sold",
    imageSrc: "/paintings/window-at-dusk.jpg",
  },
  {
    id: "ceramic-and-shadow",
    title: "Ceramic and Shadow",
    series: "Still Lifes",
    year: 2026,
    medium: "Oil and cold wax on panel",
    dimensions: "60 × 50 cm",
    status: "Available",
    imageSrc: "/paintings/ceramic-and-shadow.jpg",
  },
  {
    id: "north-light-study-ii",
    title: "North Light Study II",
    series: "Studies",
    year: 2025,
    medium: "Acrylic and charcoal on linen",
    dimensions: "45 × 45 cm",
    status: "Available",
    imageSrc: "/paintings/north-light-study-ii.jpg",
  },
  {
    id: "quiet-table-no-7",
    title: "Quiet Table No. 7",
    series: "Still Lifes",
    year: 2024,
    medium: "Oil on linen",
    dimensions: "80 × 70 cm",
    status: "Commissioned",
    imageSrc: "/paintings/quiet-table-no-7.jpg",
  },
  {
    id: "late-lamp-study",
    title: "Late Lamp Study",
    series: "Studies",
    year: 2026,
    medium: "Oil on birch panel",
    dimensions: "40 × 30 cm",
    status: "Available",
    imageSrc: "/paintings/late-lamp-study.jpg",
  },
];

const SERIES_FILTERS = ["All", "Nocturnes", "Still Lifes", "Studies"] as const;

export default function PaintingGrid() {
  const [selectedSeries, setSelectedSeries] = useState<(typeof SERIES_FILTERS)[number]>("All");

  const filteredPaintings =
    selectedSeries === "All"
      ? PAINTINGS
      : PAINTINGS.filter((painting) => painting.series === selectedSeries);

  return (
    <div className="mt-10">
      {/* Series Filter Tabs */}
      <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
        {SERIES_FILTERS.map((series) => {
          const isActive = selectedSeries === series;
          return (
            <button
              key={series}
              type="button"
              onClick={() => setSelectedSeries(series)}
              className={`rounded-md border px-3.5 py-1.5 text-xs font-medium transition ${
                isActive
                  ? "border-white/25 bg-[#2a2a2a] text-white"
                  : "border-white/8 bg-transparent text-zinc-400 hover:border-white/15 hover:text-zinc-200"
              }`}
            >
              {series}
            </button>
          );
        })}
      </div>

      {/* 3-Column Responsive Artwork Grid */}
      <div className="grid grid-cols-1 gap-6 text-left sm:grid-cols-2 lg:grid-cols-3">
        {filteredPaintings.map((painting) => (
          <article
            key={painting.id}
            className="group overflow-hidden rounded-lg border border-white/8 bg-[#141414] transition hover:border-white/20"
          >
            <div className="relative aspect-4/5 w-full overflow-hidden bg-zinc-900">
              <Image
                src={painting.imageSrc}
                alt={`${painting.title}, ${painting.medium.toLowerCase()}, ${painting.year}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-[1.03]"
              />
            </div>

            <div className="p-4">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-mono text-sm font-medium text-white">
                  {painting.title}
                </h3>
                <span className="shrink-0 text-xs text-zinc-500">
                  {painting.year}
                </span>
              </div>

              <p className="mt-1 text-xs text-zinc-400">
                {painting.medium} · {painting.dimensions}
              </p>

              <div className="mt-3 flex items-center justify-between border-t border-white/6 pt-3 text-[11px]">
                <span className="text-zinc-500">{painting.series}</span>
                <span
                  className={
                    painting.status === "Available"
                      ? "text-zinc-200"
                      : "text-zinc-500"
                  }
                >
                  {painting.status}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}