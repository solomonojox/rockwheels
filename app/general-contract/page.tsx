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
    "Project Planning and Consultation",
    "Comprehensive Site Management",
    "Subcontractor Management and Coordination",
    "Quality Control and Assurance",
    "Cost Estimation and Budget Control",
    "Construction Documentation and Compliance",
    "Safety Protocols and Compliance",
    "Project Progress Reporting",
    "Technology Integration for Efficiency",
    "Post-Construction Support",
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
            <section className="relative flex min-h-[55vh] sm:min-h-[68vh] items-end overflow-hidden bg-[#14181D]">
                <Image
                    src="/images/contract.jpg"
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
                        General Contracts
                    </h1>
                    <div className="mt-6 h-0.75 w-16 bg-[#E8A33D]" />
                </div>
            </section>

            {/* ------------------------------------------------------------------ */}
            {/* CTA banner                                                        */}
            {/* ------------------------------------------------------------------ */}
            <section className="bg-[#3D4B5C] px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
                <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                    <div className="lg:col-span-6">
                        <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#E8A33D]">
                            Planning to completion
                        </p>
                        <h2 className="mt-4 font-(family-name:--font-display) text-3xl sm:text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-white">
                            General Contracts
                        </h2>
                        <p className="mt-6 max-w-md text-[15px] leading-relaxed text-white/70">
                            Our General Contracts services provide comprehensive solutions
                            for a diverse range of construction and development projects.
                            As a trusted partner in construction, our team excels in
                            delivering high-quality, cost-effective, timely work — whether
                            it&apos;s commercial, residential, or infrastructure, we
                            oversee every aspect from planning to completion.
                        </p>
                        <a
                            href="#service"
                            className="mt-8 inline-block bg-[#E8A33D] px-7 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-[#14181D] transition-colors duration-300 hover:bg-white"
                        >
                            Learn More
                        </a>
                    </div>
                    <div className="relative lg:col-span-6">
                        <div className="relative aspect-4/3 w-full">
                            <Image
                                src="/images/contract-header.jpg"
                                alt="Rockwheels general contracts"
                                fill
                                sizes="(min-width: 1024px) 40vw, 100vw"
                                className="object-cover"
                            />
                            <CornerMarks className="text-[#E8A33D]" inset />
                        </div>
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------------------------ */}
            {/* Features checklist                                                */}
            {/* ------------------------------------------------------------------ */}
            <section id="service" className="scroll-mt-10 border-t border-[#14181D]/10 bg-white px-6 py-16 sm:px-10 sm:py-24 lg:px-16">
                <div className="mx-auto max-w-5xl">
                    <p className="text-center font-mono text-xs uppercase tracking-[0.3em] text-[#3D4B5C]">
                        Scope
                    </p>
                    <h3 className="mx-auto mt-4 max-w-xl text-center font-(family-name:--font-display) text-3xl sm:text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-[#14181D]">
                        Our services cover the following
                    </h3>

                    <ul className="mt-12 grid grid-cols-1 gap-px overflow-hidden border border-[#14181D]/10 bg-[#14181D]/10 sm:grid-cols-2">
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