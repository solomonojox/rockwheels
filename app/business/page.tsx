import Image from "next/image";
import { Barlow_Condensed, Inter, IBM_Plex_Mono } from "next/font/google";
import {
    Compass,
    LineChart,
    Cog,
    Network,
    Users,
    ShieldCheck,
    GraduationCap,
    BarChart3,
    ClipboardCheck,
    RefreshCw,
    type LucideIcon,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Fonts
// A condensed industrial display face for headings, a clean body face, and a
// mono utility face for eyebrows / labels — evokes technical / engineering
// documentation, which fits Rockwheels' heavy-equipment & logistics identity.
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
        icon: Compass,
        title: "Strategic Business Consulting",
        description:
            "Personalized guidance for your business needs — expert insight, actionable strategy, and tailored plans for sustainable growth.",
    },
    {
        icon: LineChart,
        title: "Market Analysis",
        description:
            "Comprehensive market insight for informed decisions. We surface trends, consumer behaviour, and competitor strategy so you can act with confidence.",
    },
    {
        icon: Cog,
        title: "Operational Optimization",
        description:
            "We analyse your processes, identify inefficiencies, and implement solutions that streamline operations — from small tweaks to full transformation.",
    },
    {
        icon: Network,
        title: "Technology Integration",
        description:
            "Cloud computing, AI, IoT and more, integrated seamlessly into how you work — with ongoing support to keep your stack optimized.",
    },
    {
        icon: Users,
        title: "Business Process Outsourcing",
        description:
            "Delegate non-core tasks like customer support and finance to our specialized team, freeing your resources for growth and innovation.",
    },
    {
        icon: ShieldCheck,
        title: "Business Continuity & Crisis Management",
        description:
            "Prepare for disruption with expert plans that minimize downtime, protect assets, and keep operations running through proactive risk assessment.",
    },
    {
        icon: GraduationCap,
        title: "Training & Development",
        description:
            "Tailored programs that equip your workforce with the skills and knowledge to perform — an investment in your team's long-term success.",
    },
    {
        icon: BarChart3,
        title: "Business Intelligence & Data Analytics",
        description:
            "Raw data, turned into market trends and operational insight — giving you the agility and competitiveness to drive growth.",
    },
    {
        icon: ClipboardCheck,
        title: "Regulatory Compliance",
        description:
            "We track changes in relevant regulation and adapt your continuity plans accordingly, so you stay compliant as standards evolve.",
    },
    {
        icon: RefreshCw,
        title: "Continuous Improvement Initiatives",
        description:
            "We regularly review and update Business Continuity Plans against evolving needs, industry best practice, and lessons from real-world testing.",
    },
];

const capabilities = [
    "Flexible, scalable engagement",
    "Specialist expertise on demand",
    "Built around your market",
    "Plans that adapt as you grow",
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
                    src="/images/business.jpg"
                    alt=""
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-center opacity-45"
                />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#14181D] via-[#14181D]/70 to-[#14181D]/20" />

                {/* corner registration marks — signature motif, echoed on the intro
            frame and on card hover */}
                <CornerMarks className="text-[#E8A33D]/70" />

                <div className="relative z-10 w-full px-6 pb-14 sm:px-10 sm:pb-20 lg:px-16">
                    <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.35em] text-[#E8A33D]">
                        Rockwheels Limited — Enterprise Services
                    </p>
                    <h1 className="mt-4 max-w-4xl font-(family-name:--font-display) text-[13vw] sm:text-6xl md:text-7xl lg:text-8xl font-semibold uppercase leading-[0.92] tracking-tight text-white">
                        Business Solutions
                        <br />
                        &amp; Services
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
                        Solutions that scale with your business
                    </h2>
                    <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-[#3D4B5C]">
                        Limited resources, complex markets, and a constantly shifting
                        landscape can make it difficult to reach your full potential.
                        Our Business Solutions as a Service gives you flexible, scalable
                        access to the expertise you need to drive growth and clear the
                        obstacles in front of you.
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
                            src="/images/business-continuity.jpg"
                            alt="Rockwheels business solutions"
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
                                <Icon
                                    strokeWidth={1.5}
                                    className="h-7 w-7 text-[#E8A33D]"
                                />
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
// Decorative corner registration marks — the page's signature element,
// borrowed from technical / blueprint drawings to nod at Rockwheels'
// engineering and heavy-equipment world.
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