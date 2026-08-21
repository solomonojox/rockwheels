import Image from "next/image";
import { Barlow_Condensed, Inter, IBM_Plex_Mono } from "next/font/google";
import { CheckSquare } from "lucide-react";

// ---------------------------------------------------------------------------
// Fonts — shared with the other service pages for site-wide consistency.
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

// ---------------------------------------------------------------------------
// Content
// ---------------------------------------------------------------------------
const features = [
    "Strategic Sourcing Solutions",
    "Supplier Relationship Management",
    "Cost Optimization and Negotiation",
    "Quality Assurance and Compliance",
    "Risk Management and Mitigation",
    "Supply Chain Visibility",
    "Customized Procurement Strategies",
    "Environmental and Social Responsibility",
    "Technology Integration",
    "Continuous Improvement Initiatives",
];

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function Page() {
    return (
        <main
            className={`${display.variable} ${body.variable} ${mono.variable} font-(family-name:--font-body) bg-[#F5F3EE] text-[#14181D]`}
        >
            {/* ------------------------------------------------------------------ */}
            {/* Hero                                                              */}
            {/* ------------------------------------------------------------------ */}
            <section className="relative flex min-h-[50vh] sm:min-h-[60vh] items-end overflow-hidden bg-[#14181D]">
                <Image
                    src="/images/procurement-banner.jpg"
                    alt=""
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-center opacity-45"
                />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#14181D] via-[#14181D]/70 to-[#14181D]/20" />
                <CornerMarks className="text-[#E8A33D]/70" />

                <div className="relative z-10 w-full px-6 pb-14 sm:px-10 sm:pb-20 lg:px-16">
                    <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.35em] text-[#E8A33D]">
                        Rockwheels Limited — Enterprise Services
                    </p>
                    <h1 className="mt-4 max-w-4xl font-(family-name:--font-display) text-[13vw] sm:text-6xl md:text-7xl lg:text-8xl font-semibold uppercase leading-[0.92] tracking-tight text-white">
                        Procurement &amp; Supply
                    </h1>
                    <div className="mt-6 h-0.75 w-16 bg-[#E8A33D]" />
                </div>
            </section>

            {/* ------------------------------------------------------------------ */}
            {/* Overview + features                                              */}
            {/* ------------------------------------------------------------------ */}
            <section className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-16 sm:px-10 sm:py-24 lg:grid-cols-12 lg:gap-10 lg:px-16">
                {/* Image column */}
                <div className="lg:col-span-5">
                    <div className="relative aspect-4/5 w-full lg:sticky lg:top-10">
                        <Image
                            src="/images/procurement.jpg"
                            alt="Rockwheels procurement and supply"
                            fill
                            sizes="(min-width: 1024px) 35vw, 100vw"
                            className="object-cover"
                        />
                        <CornerMarks className="text-[#14181D]" inset />
                    </div>
                </div>

                {/* Text + features column */}
                <div className="lg:col-span-7">
                    <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#3D4B5C]">
                        Overview
                    </p>
                    <h2 className="mt-4 font-(family-name:--font-display) text-4xl sm:text-5xl font-semibold uppercase leading-[0.95] tracking-tight text-[#14181D]">
                        Strategic sourcing for
                        <br className="hidden sm:block" /> sustainable success
                    </h2>
                    <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-[#3D4B5C]">
                        Our Procurement and Supply services optimize sourcing,
                        purchasing, and distribution for cost-effectiveness,
                        reliability, and sustainability. Our procurement experts work
                        closely with you to streamline procurement activity, improve
                        supply chain efficiency, and drive sourcing initiatives that
                        align with your business goals.
                    </p>

                    <h3 className="mt-12 font-mono text-xs uppercase tracking-[0.3em] text-[#3D4B5C]">
                        Key Features of Our Procurement and Supply Services
                    </h3>

                    <ul className="mt-6 grid grid-cols-1 gap-px overflow-hidden border border-[#14181D]/10 bg-[#14181D]/10 sm:grid-cols-2">
                        {features.map((feature) => (
                            <li
                                key={feature}
                                className="group relative flex items-center gap-3 bg-white p-5 transition-colors duration-300 hover:bg-[#14181D]"
                            >
                                <span className="absolute left-0 top-0 h-full w-0.75 bg-[#E8A33D] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                <CheckSquare
                                    strokeWidth={1.5}
                                    className="h-5 w-5 shrink-0 text-[#E8A33D]"
                                />
                                <span className="text-sm font-medium leading-snug text-[#14181D] transition-colors duration-300 group-hover:text-white">
                                    {feature}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </main>
    );
}

// ---------------------------------------------------------------------------
// Decorative corner registration marks — same signature element used across
// the site's service pages.
// ---------------------------------------------------------------------------
function CornerMarks({
    className = "",
    inset = false,
}: {
    className?: string;
    inset?: boolean;
}) {
    const pos = inset
        ? "-inset-3 sm:-inset-4"
        : "inset-4 sm:inset-6 lg:inset-8";
    return (
        <div className={`pointer-events-none absolute ${pos} z-10 ${className}`}>
            <span className="absolute left-0 top-0 h-px w-5 bg-current" />
            <span className="absolute left-0 top-0 h-5 w-px bg-current" />
            <span className="absolute right-0 top-0 h-px w-5 bg-current" />
            <span className="absolute right-0 top-0 h-5 w-px bg-current" />
            <span className="absolute bottom-0 left-0 h-px w-5 bg-current" />
            <span className="absolute bottom-0 left-0 h-5 w-px bg-current" />
            <span className="absolute bottom-0 right-0 h-px w-5 bg-current" />
            <span className="absolute bottom-0 right-0 h-5 w-px bg-current" />
        </div>
    );
}