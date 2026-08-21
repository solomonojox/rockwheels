"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryImage } from "@/lib/gallery-data";

export default function Lightbox({ images }: { images: GalleryImage[] }) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const close = () => setOpenIndex(null);
    const showPrev = () => setOpenIndex((i) => (i === null ? i : Math.max(i - 1, 0)));
    const showNext = () =>
        setOpenIndex((i) => (i === null ? i : Math.min(i + 1, images.length - 1)));

    return (
        <>
            {/* Thumbnail grid */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {images.map((image, i) => (
                    <button
                        key={image.src}
                        type="button"
                        onClick={() => setOpenIndex(i)}
                        className="group relative aspect-4/3 overflow-hidden"
                    >
                        <Image
                            src={image.src}
                            alt={image.caption ?? ""}
                            fill
                            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                    </button>
                ))}
            </div>

            {/* Full-screen viewer */}
            {openIndex !== null && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-[#14181D]/95 p-4 sm:p-8"
                    onClick={close}
                >
                    <button
                        type="button"
                        onClick={close}
                        aria-label="Close"
                        className="absolute right-5 top-5 text-white/80 transition-colors hover:text-white"
                    >
                        <X className="h-7 w-7" strokeWidth={1.5} />
                    </button>

                    {openIndex > 0 && (
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                showPrev();
                            }}
                            aria-label="Previous image"
                            className="absolute left-2 sm:left-5 text-white/80 transition-colors hover:text-white"
                        >
                            <ChevronLeft className="h-9 w-9" strokeWidth={1.5} />
                        </button>
                    )}

                    {openIndex < images.length - 1 && (
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                showNext();
                            }}
                            aria-label="Next image"
                            className="absolute right-2 sm:right-5 text-white/80 transition-colors hover:text-white"
                        >
                            <ChevronRight className="h-9 w-9" strokeWidth={1.5} />
                        </button>
                    )}

                    <div
                        className="relative h-[70vh] w-full max-w-4xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Image
                            src={images[openIndex].src}
                            alt={images[openIndex].caption ?? ""}
                            fill
                            sizes="90vw"
                            className="object-contain"
                        />
                    </div>

                    {images[openIndex].caption && (
                        <p className="absolute bottom-6 left-1/2 -translate-x-1/2 px-4 text-center font-mono text-xs uppercase tracking-[0.2em] text-white/60">
                            {images[openIndex].caption}
                        </p>
                    )}
                </div>
            )}
        </>
    );
}