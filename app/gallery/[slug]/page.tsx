import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Barlow_Condensed, Inter, IBM_Plex_Mono } from "next/font/google";
import { ArrowLeft, ArrowRight, Calendar, MapPin, Building2 } from "lucide-react";
import { galleryItems } from "@/lib/gallery-data";
import Lightbox from "./lightbox";

// ---------------------------------------------------------------------------
// Fonts — shared with the rest of the site for consistency.
// ---------------------------------------------------------------------------
const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});
const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-mono",
});

// In Next.js 15+, `params` is a Promise and must be awaited before use.
type Props = { params: Promise<{ slug: string }> };

// Pre-render a static page for every item at build time.
export function generateStaticParams() {
  return galleryItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = galleryItems.find((i) => i.slug === slug);
  if (!item) return {};
  return {
    title: `${item.title} — Rockwheels Limited`,
    description: item.summary,
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const index = galleryItems.findIndex((i) => i.slug === slug);
  const item = galleryItems[index];

  if (!item) notFound();

  const prevItem = galleryItems[(index - 1 + galleryItems.length) % galleryItems.length];
  const nextItem = galleryItems[(index + 1) % galleryItems.length];

  return (
    <main
      className={`${display.variable} ${body.variable} ${mono.variable} font-(family-name:--font-body) bg-[#F5F3EE] text-[#14181D]`}
    >
      {/* ------------------------------------------------------------------ */}
      {/* Hero                                                              */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative flex min-h-[55vh] sm:min-h-[65vh] items-end overflow-hidden bg-[#14181D]">
        <Image
          src={item.coverImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-50"
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#14181D] via-[#14181D]/60 to-[#14181D]/10" />

        <div className="relative z-10 w-full px-6 pb-12 sm:px-10 sm:pb-16 lg:px-16">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-white/70 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to gallery
          </Link>

          <span className="mt-6 inline-block bg-[#E8A33D] px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#14181D]">
            {item.category}
          </span>
          <h1 className="mt-4 max-w-3xl font-(family-name:--font-display) text-4xl sm:text-6xl md:text-7xl font-semibold uppercase leading-[0.95] tracking-tight text-white">
            {item.title}
          </h1>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Meta + description                                                */}
      {/* ------------------------------------------------------------------ */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-16 sm:px-10 sm:py-24 lg:grid-cols-12 lg:gap-10 lg:px-16">
        <div className="lg:col-span-4">
          <ul className="space-y-4 border-t border-[#14181D]/10 pt-6">
            <li className="flex items-start gap-3">
              <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#E8A33D]" strokeWidth={1.5} />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#3D4B5C]">
                  Year
                </p>
                <p className="text-sm text-[#14181D]">{item.year}</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E8A33D]" strokeWidth={1.5} />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#3D4B5C]">
                  Location
                </p>
                <p className="text-sm text-[#14181D]">{item.location}</p>
              </div>
            </li>
            {item.client && (
              <li className="flex items-start gap-3">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E8A33D]" strokeWidth={1.5} />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#3D4B5C]">
                    Client
                  </p>
                  <p className="text-sm text-[#14181D]">{item.client}</p>
                </div>
              </li>
            )}
          </ul>
        </div>

        <div className="lg:col-span-8">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#3D4B5C]">
            Overview
          </p>
          <div className="mt-4 space-y-5">
            {item.description.map((paragraph, i) => (
              <p key={i} className="max-w-2xl text-[15px] leading-relaxed text-[#3D4B5C]">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Image gallery                                                     */}
      {/* ------------------------------------------------------------------ */}
      <section className="border-t border-[#14181D]/10 bg-white px-6 py-16 sm:px-10 sm:py-24 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#3D4B5C]">
            Gallery
          </p>
          <h2 className="mt-4 font-(family-name:--font-display) text-3xl sm:text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-[#14181D]">
            From the field
          </h2>
          <div className="mt-10">
            <Lightbox images={item.images} />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Prev / next navigation                                           */}
      {/* ------------------------------------------------------------------ */}
      <section className="grid grid-cols-1 border-t border-[#14181D]/10 sm:grid-cols-2">
        <Link
          href={`/gallery/${prevItem.slug}`}
          className="group flex items-center gap-4 border-b border-[#14181D]/10 px-6 py-10 sm:border-b-0 sm:border-r sm:px-10 lg:px-16"
        >
          <ArrowLeft className="h-5 w-5 shrink-0 text-[#E8A33D] transition-transform duration-300 group-hover:-translate-x-1" />
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#3D4B5C]">
              Previous
            </p>
            <p className="mt-1 font-(family-name:--font-display) text-lg font-semibold uppercase leading-tight tracking-tight text-[#14181D]">
              {prevItem.title}
            </p>
          </div>
        </Link>

        <Link
          href={`/gallery/${nextItem.slug}`}
          className="group flex items-center justify-between gap-4 px-6 py-10 sm:px-10 lg:px-16"
        >
          <div className="text-right">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#3D4B5C]">
              Next
            </p>
            <p className="mt-1 font-(family-name:--font-display) text-lg font-semibold uppercase leading-tight tracking-tight text-[#14181D]">
              {nextItem.title}
            </p>
          </div>
          <ArrowRight className="h-5 w-5 shrink-0 text-[#E8A33D] transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </section>
    </main>
  );
}