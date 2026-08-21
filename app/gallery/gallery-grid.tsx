"use client";

import { useMemo, useState } from "react";
import type { GalleryCategory, GalleryItem } from "@/lib/gallery-data";
import ProjectCard from "./project-card";

const TABS: Array<GalleryCategory | "All"> = ["All", "Project", "Training"];

export default function GalleryGrid({ items }: { items: GalleryItem[] }) {
    const [active, setActive] = useState<(typeof TABS)[number]>("All");

    const filtered = useMemo(
        () => (active === "All" ? items : items.filter((item) => item.category === active)),
        [items, active]
    );

    return (
        <div>
            {/* Filter tabs */}
            <div className="flex flex-wrap gap-2">
                {TABS.map((tab) => {
                    const isActive = tab === active;
                    return (
                        <button
                            key={tab}
                            type="button"
                            onClick={() => setActive(tab)}
                            className={`border px-5 py-2 font-mono text-xs uppercase tracking-[0.2em] transition-colors duration-300 ${isActive
                                    ? "border-[#14181D] bg-[#14181D] text-white"
                                    : "border-[#14181D]/15 bg-transparent text-[#3D4B5C] hover:border-[#14181D]/40"
                                }`}
                        >
                            {tab}
                        </button>
                    );
                })}
            </div>

            {/* Grid */}
            {filtered.length > 0 ? (
                <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
                    {filtered.map((item) => (
                        <ProjectCard key={item.slug} item={item} />
                    ))}
                </div>
            ) : (
                <p className="mt-14 text-sm text-[#3D4B5C]">Nothing here yet — check back soon.</p>
            )}
        </div>
    );
}