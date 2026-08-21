import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { GalleryItem } from "@/lib/gallery-data";

export default function ProjectCard({ item }: { item: GalleryItem }) {
    const { slug, title, category, year, location, summary, coverImage, secondaryImage } =
        item;

    return (
        <Link href={`/gallery/${slug}`} className="group block">
            {/* Tilted two-image stack */}
            <div className="relative aspect-4/5 w-full">
                {/* Back image — peeks out further on hover */}
                <div className="absolute inset-0 origin-bottom-left -rotate-2 overflow-hidden border-4 border-white shadow-md transition-transform duration-500 ease-out group-hover:-rotate-5 group-hover:translate-x-1 group-hover:-translate-y-1">
                    <Image
                        src={secondaryImage}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                        className="object-cover"
                    />
                </div>

                {/* Front image */}
                <div className="absolute inset-0 overflow-hidden border-4 border-white shadow-xl transition-transform duration-500 ease-out group-hover:-rotate-2 group-hover:-translate-y-1">
                    <Image
                        src={coverImage}
                        alt={title}
                        fill
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-[#14181D]/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>

                {/* Category tag */}
                <span className="absolute left-3 top-3 z-10 bg-[#E8A33D] px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#14181D]">
                    {category}
                </span>
            </div>

            {/* Copy */}
            <div className="mt-7 px-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#3D4B5C]">
                    {year} — {location}
                </p>
                <h3 className="mt-2 font-(family-name:--font-display) text-2xl font-semibold uppercase leading-[1.02] tracking-tight text-[#14181D] transition-colors duration-300 group-hover:text-[#E8A33D]">
                    {title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#3D4B5C]">
                    {summary}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#14181D] transition-all duration-300 group-hover:gap-3">
                    View
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                </span>
            </div>
        </Link>
    );
}