import Image from "next/image";
import { Barlow_Condensed, Inter, IBM_Plex_Mono } from "next/font/google";
import {
    ClipboardCheck,
    Settings2,
    AlertTriangle,
    GraduationCap,
    RefreshCw,
    Siren,
    Leaf,
    type LucideIcon,
} from "lucide-react";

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
type Service = {
    icon: LucideIcon;
    title: string;
    description: string;
};

const services: Service[] = [
    {
        icon: ClipboardCheck,
        title: "Comprehensive Compliance Audits",
        description:
            "Our experts audit your QHSES practices, ensuring compliance and aligning operations with industry standards.",
    },
    {
        icon: Settings2,
        title: "Customized QHSES Management Systems",
        description:
            "We build custom QHSES systems that integrate policy into one holistic approach to quality and safety.",
    },
    {
        icon: AlertTriangle,
        title: "Risk Assessment & Mitigation",
        description:
            "We analyse risk with advanced methods to prevent incidents and strengthen your operational resilience.",
    },
    {
        icon: GraduationCap,
        title: "Employee Training & Awareness",
        description:
            "Comprehensive training keeps your staff informed on quality, safety, and environmental sustainability.",
    },
    {
        icon: RefreshCw,
        title: "Continuous Improvement Initiatives",
        description:
            "We adapt strategy based on emerging trends, fostering ongoing innovation across QHSES consultancy.",
    },
    {
        icon: Siren,
        title: "Emergency Response Planning",
        description:
            "We build emergency plans around safety — simulations, drills, and employee wellbeing for your organization.",
    },
    {
        icon: Leaf,
        title: "Environmental Sustainability Solutions",
        description:
            "Strategies for environmental stewardship, resource optimization, and eco-friendly operations.",
    },
];

const capabilities = [
    "Regulatory compliance, sustained",
    "A culture of safety by design",
    "Practices tailored to your operation",
    "Expert-led implementation",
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
            <section className="relative flex min-h-[62vh] sm:min-h-[75vh] items-end overflow-hidden bg-[#14181D]">
                <Image
                    src="/images/qhses-header.jpg"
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
                        QHSES Consultancy
                    </h1>
                    <div className="mt-6 h-0.75 w-16 bg-[#E8A33D]" />
                </div>
            </section>

            {/* ------------------------------------------------------------------ */}
            {/* Intro                                                             */}
            {/* ------------------------------------------------------------------ */}
            <section className="mx-auto max-w-4xl px-6 py-16 text-center sm:px-10 sm:py-24 lg:px-16">
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#3D4B5C]">
                    Overview
                </p>
                <h2 className="mx-auto mt-4 max-w-2xl font-(family-name:--font-display) text-4xl sm:text-5xl font-semibold uppercase leading-[0.95] tracking-tight text-[#14181D]">
                    Quality, health, safety, environment &amp; security
                </h2>
                <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-[#3D4B5C]">
                    Our QHSES consultancy gives organizations the tools and strategies
                    to achieve and sustain excellence across Quality, Health, Safety,
                    Environment, and Security. Ensuring compliance with regulatory
                    standards and fostering a culture of safety and sustainability is
                    paramount — our team collaborates with you to assess, implement,
                    and optimize QHSES practices tailored to your operational needs.
                </p>

                <ul className="mx-auto mt-10 grid max-w-xl grid-cols-1 gap-x-6 gap-y-3 text-left sm:grid-cols-2">
                    {capabilities.map((item) => (
                        <li
                            key={item}
                            className="flex items-start gap-3 border-t border-[#14181D]/10 pt-3 text-sm text-[#14181D]"
                        >
                            <span className="mt-1.75 h-1.5 w-1.5 shrink-0 bg-[#E8A33D]" />
                            {item}
                        </li>
                    ))}
                </ul>
            </section>

            {/* ------------------------------------------------------------------ */}
            {/* Services grid                                                     */}
            {/* ------------------------------------------------------------------ */}
            <section className="border-t border-[#14181D]/10 bg-white px-6 py-16 sm:px-10 sm:py-24 lg:px-16">
                <div className="mx-auto max-w-7xl">
                    <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#3D4B5C]">
                        What we offer
                    </p>
                    <h2 className="mt-4 font-(family-name:--font-display) text-4xl sm:text-5xl font-semibold uppercase leading-[0.95] tracking-tight text-[#14181D]">
                        Key features of our QHSES services
                    </h2>

                    <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden border border-[#14181D]/10 bg-[#14181D]/10 sm:grid-cols-2 lg:grid-cols-3">
                        {services.map(({ icon: Icon, title, description }) => (
                            <article
                                key={title}
                                className="group relative flex flex-col gap-4 bg-white p-7 sm:p-8 transition-colors duration-300 hover:bg-[#14181D]"
                            >
                                <span className="absolute left-0 top-0 h-full w-0.75 bg-[#E8A33D] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                <Icon strokeWidth={1.5} className="h-7 w-7 text-[#E8A33D]" />
                                <h3 className="font-(family-name:--font-display) text-xl font-semibold uppercase leading-tight tracking-tight text-[#14181D] transition-colors duration-300 group-hover:text-white">
                                    {title}
                                </h3>
                                <p className="text-sm leading-relaxed text-[#3D4B5C] transition-colors duration-300 group-hover:text-white/70">
                                    {description}
                                </p>
                            </article>
                        ))}
                    </div>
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