export type GalleryCategory = "Project" | "Training";

export type GalleryImage = {
    src: string;
    caption?: string;
};

export type GalleryItem = {
    slug: string;
    title: string;
    category: GalleryCategory;
    year: string;
    location: string;
    client?: string;
    summary: string;
    description: string[];
    /** Front image used on the listing card */
    coverImage: string;
    /** Peeks out from behind the cover image on the listing card */
    secondaryImage: string;
    /** Full set shown on the detail page */
    images: GalleryImage[];
};

// ---------------------------------------------------------------------------
// Replace the image paths below with your real assets under /public/images/gallery.
// ---------------------------------------------------------------------------
export const galleryItems: GalleryItem[] = [
    {
        slug: "port-harcourt-equipment-deployment",
        title: "Heavy Equipment Deployment — Port Harcourt Terminal",
        category: "Project",
        year: "2024",
        location: "Port Harcourt, Rivers State",
        client: "Terminal Operations Client",
        summary:
            "Full-scale mobilization of heavy plant equipment to support terminal expansion works on a tight delivery schedule.",
        description: [
            "Rockwheels mobilized a fleet of heavy equipment to support the expansion of a busy terminal facility, coordinating transport, on-site logistics, and equipment handover across multiple phases of the works.",
            "Our team managed site access, operator scheduling, and daily equipment checks throughout, keeping the project on time and within the client's operational safety requirements.",
        ],
        coverImage: "/images/gallery/4.jpeg",
        secondaryImage: "/images/gallery/5.jpeg",
        images: [
            { src: "/images/gallery/1.jpg", caption: "Equipment arriving on site" },
            { src: "/images/gallery/2.jpg", caption: "Terminal yard mobilization" },
            { src: "/images/gallery/3.jpg", caption: "Operator handover briefing" },
            { src: "/images/gallery/4.jpeg", caption: "Daily equipment inspection" },
            { src: "/images/gallery/5.jpeg", caption: "Works in progress" },
        ],
    },
    {
        slug: "lagos-warehouse-retrofit",
        title: "Warehouse & Distribution Facility Retrofit",
        category: "Project",
        year: "2024",
        location: "Lagos, Lagos State",
        client: "FMCG Distribution Client",
        summary:
            "Structural and layout retrofit of an existing distribution facility to improve throughput and racking capacity.",
        description: [
            "This retrofit reworked an ageing distribution facility into a higher-throughput operation — new racking layout, improved loading bay flow, and upgraded lighting and safety signage across the floor.",
            "We worked in live phases to avoid disrupting the client's ongoing distribution schedule, closing out each zone before moving to the next.",
        ],
        coverImage: "/images/gallery/lagos-warehouse-retrofit/cover.jpg",
        secondaryImage: "/images/gallery/lagos-warehouse-retrofit/secondary.jpg",
        images: [
            { src: "/images/gallery/lagos-warehouse-retrofit/cover.jpg", caption: "Retrofitted racking bays" },
            { src: "/images/gallery/lagos-warehouse-retrofit/1.jpg", caption: "New loading bay layout" },
            { src: "/images/gallery/lagos-warehouse-retrofit/2.jpg", caption: "Floor marking and signage" },
            { src: "/images/gallery/lagos-warehouse-retrofit/3.jpg", caption: "Handover walkthrough" },
        ],
    },
    {
        slug: "qhses-site-safety-training",
        title: "QHSES Site Safety Training Program",
        category: "Training",
        year: "2024",
        location: "Lagos, Lagos State",
        client: "Multi-site Industrial Client",
        summary:
            "A multi-day safety training program covering hazard identification, emergency response, and compliance protocol.",
        description: [
            "Our QHSES team ran a multi-day training program for site personnel, covering hazard identification, PPE protocol, and emergency response — including a live evacuation drill.",
            "Sessions were tailored to the client's specific site risks, with a short assessment at the close of the program to confirm retention.",
        ],
        coverImage: "/images/gallery/qhses-site-safety-training/cover.jpg",
        secondaryImage: "/images/gallery/qhses-site-safety-training/secondary.jpg",
        images: [
            { src: "/images/gallery/qhses-site-safety-training/cover.jpg", caption: "Classroom safety session" },
            { src: "/images/gallery/qhses-site-safety-training/1.jpg", caption: "PPE demonstration" },
            { src: "/images/gallery/qhses-site-safety-training/2.jpg", caption: "Evacuation drill" },
            { src: "/images/gallery/qhses-site-safety-training/3.jpg", caption: "Certification handover" },
        ],
    },
    {
        slug: "fleet-logistics-rollout",
        title: "Fleet Logistics System Rollout",
        category: "Project",
        year: "2023",
        location: "Abuja, FCT",
        client: "Regional Distribution Client",
        summary:
            "Deployment of a real-time fleet tracking system across a 40-vehicle logistics operation.",
        description: [
            "We deployed a real-time tracking and route optimization system across the client's 40-vehicle fleet, integrating hardware installation with driver and dispatcher training.",
            "The rollout was staged region by region, with a two-week support window in each region to work out operational kinks before moving on.",
        ],
        coverImage: "/images/gallery/fleet-logistics-rollout/cover.jpg",
        secondaryImage: "/images/gallery/fleet-logistics-rollout/secondary.jpg",
        images: [
            { src: "/images/gallery/fleet-logistics-rollout/cover.jpg", caption: "Fleet staging yard" },
            { src: "/images/gallery/fleet-logistics-rollout/1.jpg", caption: "Tracking hardware install" },
            { src: "/images/gallery/fleet-logistics-rollout/2.jpg", caption: "Dispatcher training session" },
            { src: "/images/gallery/fleet-logistics-rollout/3.jpg", caption: "Route optimization dashboard" },
        ],
    },
    {
        slug: "community-hse-drill",
        title: "Community Emergency Response Drill",
        category: "Training",
        year: "2023",
        location: "Port Harcourt, Rivers State",
        summary:
            "A joint emergency response simulation run with local community and site personnel.",
        description: [
            "Rockwheels coordinated a joint emergency response simulation involving both site personnel and neighbouring community responders, testing communication lines and response times end to end.",
            "A debrief session followed, feeding lessons learned back into the client's continuity plan.",
        ],
        coverImage: "/images/gallery/community-hse-drill/cover.jpg",
        secondaryImage: "/images/gallery/community-hse-drill/secondary.jpg",
        images: [
            { src: "/images/gallery/community-hse-drill/cover.jpg", caption: "Simulation briefing" },
            { src: "/images/gallery/community-hse-drill/1.jpg", caption: "Response team in position" },
            { src: "/images/gallery/community-hse-drill/2.jpg", caption: "Debrief session" },
        ],
    },
    {
        slug: "pmo-setup-consulting",
        title: "Project Management Office Setup",
        category: "Project",
        year: "2023",
        location: "Lagos, Lagos State",
        client: "Corporate Client",
        summary:
            "Establishing a standing project management office, including governance, tooling, and staff onboarding.",
        description: [
            "We helped establish a standing project management office for the client — governance structure, reporting cadence, and tooling — moving them from ad-hoc project tracking to a repeatable framework.",
            "The engagement closed with a two-week onboarding period for the client's newly appointed PMO staff.",
        ],
        coverImage: "/images/gallery/pmo-setup-consulting/cover.jpg",
        secondaryImage: "/images/gallery/pmo-setup-consulting/secondary.jpg",
        images: [
            { src: "/images/gallery/pmo-setup-consulting/cover.jpg", caption: "Governance workshop" },
            { src: "/images/gallery/pmo-setup-consulting/1.jpg", caption: "Reporting framework review" },
            { src: "/images/gallery/pmo-setup-consulting/2.jpg", caption: "Staff onboarding session" },
        ],
    },
];