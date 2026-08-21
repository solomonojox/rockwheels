import { Barlow_Condensed, Inter, IBM_Plex_Mono } from "next/font/google";
import { galleryItems } from "@/lib/gallery-data";
import GalleryGrid from "./gallery-grid";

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

export default function Page() {
    return (
        <main
            className={`${display.variable} ${body.variable} ${mono.variable} font-(family-name:--font-body) bg-[#F5F3EE] text-[#14181D]`}
        >
            {/* ------------------------------------------------------------------ */}
            {/* Header                                                            */}
            {/* ------------------------------------------------------------------ */}
            <section className="mx-auto max-w-7xl px-6 pb-4 pt-16 sm:px-10 sm:pt-24 lg:px-16">
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#3D4B5C]">
                    Our Work
                </p>
                <h1 className="mt-4 max-w-2xl font-(family-name:--font-display) text-5xl sm:text-6xl md:text-7xl font-semibold uppercase leading-[0.95] tracking-tight text-[#14181D]">
                    Projects &amp; Training
                </h1>
                <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-[#3D4B5C]">
                    A look at the work we&apos;ve delivered and the teams we&apos;ve
                    trained — across sites, sectors, and service lines.
                </p>
            </section>

            {/* ------------------------------------------------------------------ */}
            {/* Grid                                                              */}
            {/* ------------------------------------------------------------------ */}
            <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
                <GalleryGrid items={galleryItems} />
            </section>
        </main>
    );
}