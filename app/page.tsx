import ContactForm from "@/components/contact-form";
import Footer from "@/components/footer";
import PaintingGrid from "@/components/painting-grid";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { getArtworks } from "./actions/artworks";
import ArtworkGrid from "@/components/ArtworkGrid";

export default function Home() {
  async function PortfolioWorks() {
  const artworks = await getArtworks();
  return <ArtworkGrid artworks={artworks} />;
}
  return (
    <div className="min-h-screen bg-[#0d0d0d] text-zinc-100">
      {/* Navigation Bar */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 md:px-10">
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative h-7 w-7 overflow-hidden rounded-full border border-white/15 bg-zinc-900">
            <Image
              src="/avatar.png"
              alt="Yoseph Art"
              fill
              className="object-cover grayscale"
            />
          </div>
          <span className="font-script text-2xl tracking-wide text-zinc-200 transition-colors group-hover:text-white">
            Yoseph Art
          </span>
        </Link>
        <section className="absolute right-1 top-1 border-l border-white/8 pl-6 md:pl-8">
        <nav className="hidden sm:flex items-center gap-6 text-xs font-medium text-zinc-400 md:gap-8">
          <Link href="#portfolio" className="transition-colors hover:text-white">
            Portfolio
          </Link>
          <Link href="#about" className="hidden transition-colors hover:text-white sm:inline">
            About me
          </Link>
          <Link href="#blog" className="hidden transition-colors hover:text-white sm:inline">
            Blog
          </Link>
          <Link href="#faq" className="hidden transition-colors hover:text-white sm:inline">
            FAQ
          </Link>
          <Link
            href="#contact"
            className="rounded-md border border-white/15 bg-[#2a2a2a] px-4 py-2 text-xs font-medium text-white shadow-sm transition hover:border-white/25 hover:bg-[#363636]"
          >
            Contact me
          </Link>
        </nav>
        <nav className="flex flex-col sm:hidden mt-4 gap-3 text-xs font-medium text-zinc-400 md:gap-8 align-baseline">
          <Link href="#portfolio" className="transition-colors hover:text-white">
            Portfolio
          </Link>
          <Link href="#about" className="transition-colors hover:text-white sm:inline">
            About me
          </Link>
          <Link href="#blog" className="transition-colors hover:text-white sm:inline">
            Blog
          </Link>
          <Link href="#faq" className="transition-colors hover:text-white sm:inline">
            FAQ
          </Link>
          <Link
            href="#contact"
            className="rounded-md border border-white/15 bg-[#2a2a2a] px-4 py-2 text-xs font-medium text-white shadow-sm transition hover:border-white/25 hover:bg-[#363636]"
          >
            Contact me
          </Link>
        </nav>
        </section>
      </header>

      {/* Hero Section */}
      <main>
        <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 pt-12 pb-24 md:grid-cols-12 md:px-10 md:pt-16 md:pb-28">
          {/* Left Column: Copy & CTAs */}
          <div className="md:col-span-7">
            <p className="font-script text-2xl text-zinc-300">Yoseph Art</p>

            <h1 className="mt-3 font-mono text-3xl leading-[1.2] font-medium tracking-tight text-white sm:text-4xl lg:text-[42px]">
              Painter working with
              <br />
              light, pigment &amp; canvas
            </h1>

            <p className="mt-5 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
              Creating expressive paintings in oil and mixed media rooted in
              quiet spaces, memory, and brushwork. Available for gallery
              exhibitions, private collections, and custom commissions.
            </p>

            <div className="mt-8 flex items-center gap-6">
              <Link
                href="#contact"
                className="rounded-md border border-white/15 bg-[#2a2a2a] px-5 py-2.5 text-xs font-medium text-white transition hover:border-white/25 hover:bg-[#363636]"
              >
                Commission a work
              </Link>
              <Link
                href="#portfolio"
                className="text-xs font-medium text-zinc-300 transition hover:text-white"
              >
                View paintings
              </Link>
            </div>
          </div>

          {/* Right Column: Portrait & Geometric Accents */}
          <div className="relative flex justify-center md:col-span-5 md:justify-end">
            <div className="relative h-95 w-[320px] sm:h-107.5 sm:w-90">
              <div
                aria-hidden="true"
                className="bg-hero-grid pointer-events-none absolute bottom-12 -left-10 h-56 w-56 mask-[radial-gradient(ellipse_at_center,black_40%,transparent_75%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 right-0 h-16 w-16 bg-white/4"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-24 right-0 h-8 w-8 bg-white/5"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-24 -left-6 h-7 w-7 bg-white/5"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-6 -left-12 h-14 w-14 bg-white/4"
              />

              <div className="relative z-10 h-full w-full overflow-hidden mask-[linear-gradient(to_bottom,black_82%,transparent_100%)]">
                <Image
                  src="/artist-portrait.png"
                  alt="Monochrome portrait of painter Yoseph Art"
                  fill
                  priority
                  className="object-contain object-bottom grayscale contrast-125"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Subtle Full-Width Divider */}
        <div className="border-t border-white/[0.07]" />

        {/* Portfolio Grid Section */}
        <section id="portfolio" className="mx-auto max-w-6xl px-6 py-20 text-center md:px-10">
          <p className="text-[10px] font-semibold tracking-[0.25em] text-zinc-500 uppercase">
            Paintings
          </p>
          <h2 className="mt-3 font-mono text-2xl font-medium tracking-tight text-white sm:text-3xl">
            Selected canvases &amp; series
          </h2>
          <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-zinc-400 sm:text-sm">
            Each painting explores atmosphere, tonal contrast, and surface
            texture—from intimate studio studies to large-scale works on linen.
          </p>

          <Suspense
            fallback={
              <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 3 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="aspect-4/5 w-full animate-pulse rounded-lg border border-white/8 bg-[#141414]"
                  />
                ))}
              </div>
            }
          >
            <PortfolioWorks />
          </Suspense>
        </section>
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}