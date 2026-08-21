import Image from "next/image";
import { Barlow_Condensed, Inter, IBM_Plex_Mono } from "next/font/google";
import {
    LayoutGrid,
    Ruler,
    Wrench,
    HardHat,
    Zap,
    Armchair,
    KeyRound,
    Cpu,
    Leaf,
    Handshake,
    type LucideIcon,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Fonts — shared with the Business Solutions page for site-wide consistency.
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
        icon: LayoutGrid,
        title: "Strategic Facility Planning",
        description:
            "We analyse your facility and plan with stakeholders for optimal space, layout, and functionality.",
    },
    {
        icon: Ruler,
        title: "Space Management & Optimization",
        description:
            "We maximize space utility and optimize layouts to create collaborative, creative workspaces.",
    },
    {
        icon: Wrench,
        title: "Maintenance and Repairs",
        description:
            "Proactive maintenance and regular inspections minimize downtime and prolong the life of your assets.",
    },
    {
        icon: HardHat,
        title: "Health and Safety Compliance",
        description:
            "We ensure compliance, conduct audits, and implement safety protocols for a secure workplace.",
    },
    {
        icon: Zap,
        title: "Energy Efficiency Solutions",
        description:
            "Our team runs energy audits and recommends eco-technology that cuts costs and reduces impact.",
    },
    {
        icon: Armchair,
        title: "Amenities Management",
        description:
            "Optimized amenities improve the workplace, foster a positive culture, and support employee wellbeing.",
    },
    {
        icon: KeyRound,
        title: "Security and Access Control",
        description:
            "Safety first — we manage security systems, access control, and surveillance to safeguard your facilities.",
    },
    {
        icon: Cpu,
        title: "Technology Integration",
        description:
            "We integrate smart solutions, IoT, and software for more efficient operations and better insight.",
    },
    {
        icon: Leaf,
        title: "Sustainability Initiatives",
        description:
            "We support waste reduction, recycling, and eco-friendly practice that advance your corporate goals.",
    },
    {
        icon: Handshake,
        title: "Client-Centric Approach",
        description:
            "We prioritize collaboration — tailoring services, addressing concerns, and optimizing facility support around you.",
    },
];

const capabilities = [
    "Comprehensive asset solutions",
    "Enhanced productivity & safety",
    "Tailored to your business",
    "A dedicated expert team",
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
                    src="/images/fm.jpg"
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
                        Assets &amp; Facility
                        <br />
                        Management
                    </h1>
                    <div className="mt-6 h-0.75 w-16 bg-[#E8A33D]" />
                </div>
            </section>

            {/* ------------------------------------------------------------------ */}
            {/* Intro                                                             */}
            {/* ------------------------------------------------------------------ */}
            <section className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-16 sm:px-10 sm:py-24 lg:grid-cols-12 lg:gap-10 lg:px-16">
                <div className="lg:col-span-6 lg:pr-6">
                    <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#3D4B5C]">
                        Overview
                    </p>
                    <h2 className="mt-4 font-(family-name:--font-display) text-4xl sm:text-5xl font-semibold uppercase leading-[0.95] tracking-tight text-[#14181D]">
                        Facilities that work as hard as you do
                    </h2>
                    <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-[#3D4B5C]">
                        Our Asset Management services provide comprehensive solutions
                        for the efficient, effective operation of your physical assets
                        and spaces. A well-managed facility enhances productivity,
                        ensures safety, and creates a better environment for employees
                        and visitors alike. Our team collaborates closely with you to
                        deliver tailored solutions that fit your unique needs and
                        business objectives.
                    </p>

                    <ul className="mt-10 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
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
                </div>

                <div className="relative lg:col-span-6">
                    <div className="relative aspect-4/3 w-full">
                        <Image
                            src="/images/fm-header.jpg"
                            alt="Rockwheels asset & facility management"
                            fill
                            sizes="(min-width: 1024px) 40vw, 100vw"
                            className="object-cover"
                        />
                        <CornerMarks className="text-[#14181D]" inset />
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------------------------ */}
            {/* Services grid                                                     */}
            {/* ------------------------------------------------------------------ */}
            <section className="border-t border-[#14181D]/10 bg-white px-6 py-16 sm:px-10 sm:py-24 lg:px-16">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#3D4B5C]">
                                What we offer
                            </p>
                            <h2 className="mt-4 font-(family-name:--font-display) text-4xl sm:text-5xl font-semibold uppercase leading-[0.95] tracking-tight text-[#14181D]">
                                Key features of our services
                            </h2>
                        </div>
                    </div>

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