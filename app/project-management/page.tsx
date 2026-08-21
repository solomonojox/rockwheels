import Image from "next/image";
import { Barlow_Condensed, Inter, IBM_Plex_Mono } from "next/font/google";
import {
    CheckSquare,
    Compass,
    PlayCircle,
    Search,
    CheckCircle2,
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
const features = [
    "Strategic Project Planning",
    "Comprehensive Risk Management",
    "Project Scope Definition and Control",
    "Resource Allocation and Optimization",
    "Stakeholder Engagement and Communication",
    "Quality Assurance and Control",
    "Agile Project Management",
    "Budget Planning and Financial Management",
    "Technology Integration",
    "Post-Project Evaluation and Learning",
];

type PdcaStep = {
    icon: LucideIcon;
    letter: string;
    title: string;
    description: string;
};

const pdcaSteps: PdcaStep[] = [
    {
        icon: Compass,
        letter: "01",
        title: "Plan",
        description:
            "Clearly outline project goals, scope, and deliverables. Build a comprehensive plan covering timelines, resource allocation, and risk assessment.",
    },
    {
        icon: PlayCircle,
        letter: "02",
        title: "Do",
        description:
            "Implement the plan — assign tasks, manage resources, and carry out activities as scoped, with clear communication across the team.",
    },
    {
        icon: Search,
        letter: "03",
        title: "Check",
        description:
            "Regularly assess progress against the plan. Identify deviations, evaluate deliverable quality, and confirm alignment with the standard set.",
    },
    {
        icon: CheckCircle2,
        letter: "04",
        title: "Act",
        description:
            "Adjust the plan based on what the Check phase reveals. Apply changes that improve efficiency, and carry the lessons into future projects.",
    },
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
                    src="/images/project.jpg"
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
                        Project Management
                    </h1>
                    <div className="mt-6 h-0.75 w-16 bg-[#E8A33D]" />
                </div>
            </section>

            {/* ------------------------------------------------------------------ */}
            {/* CTA banner                                                        */}
            {/* ------------------------------------------------------------------ */}
            <section className="bg-[#14181D] px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
                <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                    <div className="lg:col-span-6">
                        <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#E8A33D]">
                            From idea to delivery
                        </p>
                        <h2 className="mt-4 font-(family-name:--font-display) text-3xl sm:text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-white">
                            Project Management
                        </h2>
                        <p className="mt-6 max-w-md text-[15px] leading-relaxed text-white/70">
                            From inception to realization, our dedicated approach navigates
                            the journey of ideation, strategizing, and meticulous
                            execution — ensuring triumphant outcomes at every stage.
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
                                src="/images/project-head.jpg"
                                alt="Rockwheels project management"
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
            {/* Intro                                                             */}
            {/* ------------------------------------------------------------------ */}
            <section id="service" className="mx-auto max-w-4xl scroll-mt-10 px-6 py-16 text-center sm:px-10 sm:py-24 lg:px-16">
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#3D4B5C]">
                    Overview
                </p>
                <h2 className="mx-auto mt-4 max-w-2xl font-(family-name:--font-display) text-4xl sm:text-5xl font-semibold uppercase leading-[0.95] tracking-tight text-[#14181D]">
                    Outsource your project management to Rockwheels
                </h2>
                <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-[#3D4B5C]">
                    Our Project Management services guide organizations through the
                    complexities of project execution, from conception to completion.
                    Our seasoned team leverages industry best practice, innovative
                    methodology, and strategic planning to deliver projects on time,
                    within budget, and to the highest standards — whether it&apos;s a
                    construction project, an IT implementation, or an organizational
                    initiative.
                </p>
            </section>

            {/* ------------------------------------------------------------------ */}
            {/* Features checklist                                                */}
            {/* ------------------------------------------------------------------ */}
            <section className="border-t border-[#14181D]/10 bg-white px-6 py-16 sm:px-10 sm:py-24 lg:px-16">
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

            {/* ------------------------------------------------------------------ */}
            {/* PDCA approach                                                     */}
            {/* ------------------------------------------------------------------ */}
            <section className="bg-[#3D4B5C] px-6 py-16 sm:px-10 sm:py-24 lg:px-16">
                <div className="mx-auto max-w-6xl text-center">
                    <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#E8A33D]">
                        Methodology
                    </p>
                    <h2 className="mx-auto mt-4 max-w-2xl font-(family-name:--font-display) text-4xl sm:text-5xl font-semibold uppercase leading-[0.95] tracking-tight text-white">
                        Our approach to project management
                    </h2>
                    <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-white/70">
                        We&apos;ve built trust in the industry through our expertise and
                        our approach to project management.
                    </p>

                    <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
                        {pdcaSteps.map(({ icon: Icon, letter, title, description }) => (
                            <div
                                key={title}
                                className="flex flex-col items-center gap-4 bg-[#3D4B5C] p-8 text-center"
                            >
                                <span className="font-mono text-xs tracking-[0.3em] text-white/40">
                                    {letter}
                                </span>
                                <Icon strokeWidth={1.5} className="h-8 w-8 text-[#E8A33D]" />
                                <h3 className="font-(family-name:--font-display) text-2xl font-semibold uppercase tracking-tight text-white">
                                    {title}
                                </h3>
                                <p className="text-sm leading-relaxed text-white/70">
                                    {description}
                                </p>
                            </div>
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