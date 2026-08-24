"use client";

import { useState } from "react";
import Image from "next/image";
import {
    XMarkIcon,
    BriefcaseIcon,
    UserGroupIcon,
    AcademicCapIcon,
} from "@heroicons/react/24/outline";

interface TeamMember {
    id: number;
    name: string;
    position: string;
    image: string;
    fullName: string;
    description: string;
    expertise?: string[];
    category: "leadership" | "advisory";
    socialLinks?: {
        linkedin?: string;
        facebook?: string;
    };
}

const teamMembers: TeamMember[] = [
    {
        id: 1,
        name: "Idahosa Osamhanze",
        position: "Chairman, Board of Directors (BoD)",
        image: "/images/team/idahosa-osamhanze.jpg",
        fullName: "Osamhanze Akugbe Idahosa",
        category: "advisory",
        description:
            "I am Osamhanze Akugbe Idahosa, a Director at the Africa Development Studies Centre, specializing in capacity building and policy research. I am also the Vice President of Femy Walsh Limited, owning Souq News Television and Walsh Radio. With over two decades of experience, I've conducted training for public and private sectors globally. My expertise includes leadership, management, public policy, change management, procurement, and supply chain management. I hold a diverse educational background, including a Ph.D. in Biblical Studies. Recognized for strong analytical, communication, and leadership skills, I am well-regarded in my field. Married with two sons.",
        expertise: ["Capacity Building", "Policy Research", "Leadership", "Change Management"],
        socialLinks: {
            linkedin: "https://www.linkedin.com/in/idahosaosamhanze/",
            facebook: "https://www.facebook.com/idahosa.osamhanze/",
        },
    },
    {
        id: 2,
        name: "Olusegun E. Olaniyi",
        position: "Founder/Managing Director",
        image: "/images/team/1.jpg",
        fullName: "Olusegun E. Olaniyi",
        category: "leadership",
        description:
            "Founder and CEO of Rockwheels Limited, is a distinguished QHSES professional and accomplished business strategist. With a proven track record, he navigates seamlessly through quality, health, safety, environment, and sustainability intersections. Olusegun, a strategic leader, blends expertise in risk management, business strategy, and environmental sustainability to propel Rockwheels Limited to unparalleled success. His commitment to excellence is evident in pioneering initiatives, ensuring operational integrity, and fostering a culture of innovation.",
        expertise: ["QHSES", "Risk Management", "Business Strategy", "Sustainability"],
        socialLinks: {
            linkedin: "https://www.linkedin.com/in/olusegunolaniyi/",
            facebook: "https://www.facebook.com/olusegun.olaniyi/",
        },
    },
    {
        id: 3,
        name: "Akpa, Solomon",
        position: "Executive Director, Operations",
        image: "/images/team/akpa-solomon.jpg",
        fullName: "Akpa, Solomon",
        category: "leadership",
        description:
            "Solomon Akpa is a dedicated professional with expertise in Asset Management, distinguished for seamless operations and exceptional QHSES (Quality, Health, Safety, Environment, and Security) standards. A versatile talent excelling in Software development, crafting innovative digital solutions, and a savvy graphic designer, seamlessly blending creativity with functionality. Proven track record in optimizing processes and elevating visual identities. Committed to delivering excellence across diverse domains, ensuring holistic proficiency in facility operations, and crafting visually compelling digital experiences.",
        expertise: ["Asset Management", "Software Development", "Graphic Design", "QHSES"],
        socialLinks: {
            linkedin: "https://www.linkedin.com/in/solomonakpas/",
            facebook: "https://www.facebook.com/solomon.akpa/",
        },
    },
    // {
    //     id: 4,
    //     name: "Jefferson J. Aku",
    //     position: "Advisory Board Member",
    //     image: "/images/team/jefferson-japheth-aku.jpg",
    //     fullName: "Jefferson Japheth Aku",
    //     category: "advisory",
    //     description:
    //         "Jefferson Japheth Aku is a Nigerian Media Entrepreneur, Business Development Professional and the founder and CEO of Condat Mobile, who calls Himself A Mobile Solution.",
    //     expertise: ["Media Entrepreneurship", "Business Development", "Mobile Solutions"],
    //     socialLinks: {
    //         linkedin: "https://www.linkedin.com/in/jeffersonjaphethaku/",
    //         facebook: "https://www.facebook.com/jefferson.japheth.aku/",
    //     },
    // },

    {
        id: 6,
        name: "Israel A. Akinfemiwa",
        position: "Executive Director, Personnel Management",
        image: "/images/team/israel-akinfemiwa.jpg",
        fullName: "Israel Adeyemi Akinfemiwa",
        category: "advisory",
        description:
            "Israel Adeyemi Akinfemiwa has evolved into a highly competent management professional, demonstrating a successful track record in overseeing and contributing to progressive organizations. His profile encompasses robust technical and managerial expertise, coupled with exceptional interpersonal skills. As a seasoned Human Resources personnel, he brings extensive experience in diverse sectors such as media, telecommunications, and industrial labor.",
        expertise: ["Human Resources", "Management", "Media", "Telecommunications"],
    },
    // {
    //     id: 7,
    //     name: "Adepoju J. Oludele",
    //     position: "Advisory Board Member",
    //     image: "/images/team/adepoju-joshua-oludele2.jpg",
    //     fullName: "Adepoju Joshua Oludele",
    //     category: "advisory",
    //     description:
    //         "Adepoju Joshua Oludele is a dedicated and results-driven Accountant with a proven track record in financial management. CEO of DaintyCrown Pastries, concurrently serving as the Accountant at Christ Anglican Schools. Demonstrates expertise in optimizing financial processes, ensuring accuracy, and fostering fiscal responsibility. Adept at strategic financial planning, budgeting, and maintaining compliance with accounting standards.",
    //     expertise: ["Financial Management", "Accounting", "Strategic Planning", "Budgeting"],
    // },
    
    {
        id: 9,
        name: "Joshua O. Akanbi (Esq.)",
        position: "Company Secretary",
        image: "/images/team/joshua-oladejo-akanbi.jpg",
        fullName: "Joshua Oladejo Akanbi",
        category: "advisory",
        description:
            "Joshua Oladejo Akanbi is a seasoned lawyer with a decade of expertise in civil litigation, contract review, and dispute resolution. With a proven track record, he brings along a wealth of experience in legal matters. He can navigate legal complexities, ensuring comprehensive and effective solutions. Joshua's dedication and proficiency for all legal needs, backed by a decade of excellence in the intricate domains of civil litigation, contract scrutiny, and dispute resolution stands him out as an invaluable asset to any organization.",
        expertise: ["Civil Litigation", "Contract Review", "Dispute Resolution", "Legal Advisory"],
    },
    {
        id: 5,
        name: "Precious N. Abonyi",
        position: "Advisory Board Member",
        image: "/images/team/precious.jpg",
        fullName: "Precious Nkiruka Abonyi",
        category: "advisory",
        description:
            "Precious Nkiruka Abonyi is a dedicated and hardworking lady who is passionate about learning, administration, event creation, growth and organisation. She is known for her strong work ethic and commitment to excellence in all her endeavors. A political and leadership enthusiast having served in different establishment and places. She's currently working as a lecturer at a Private Business Monotechnic. She also loves gymnastics activities. Precious is also a kind and compassionate person, always willing to lend a helping hand to those in need.",
        expertise: ["Administration", "Event Creation", "Leadership", "Education"],
    },
    {
        id: 8,
        name: "Adewunmi V. Abel",
        position: "Advisory Board Member",
        image: "/images/team/adewunmi-victoria-abel.jpg",
        fullName: "Adewunmi Victoria Abel",
        category: "advisory",
        description:
            "Adewunmi Victoria Abel - A highly organized and performance driven Human Resources Personnel with demonstrated ability to deliver optimal service and value. A proven leader dedicated to promoting efficient business operations and high productivity in business environments.",
        expertise: ["Human Resources", "Performance Management", "Business Operations"],
        socialLinks: {
            linkedin: "#",
            facebook: "#",
        },
    },
];

const Team = () => {
    const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
    const [activeCategory, setActiveCategory] = useState<"all" | "leadership" | "advisory">("all");

    const filteredMembers =
        activeCategory === "all"
            ? teamMembers
            : teamMembers.filter((member) => member.category === activeCategory);

    return (
        <main className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="relative h-[70vh] min-h-125 flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 z-0"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                >
                    <div className="absolute inset-0 bg-black/60" />
                </div>

                <div className="relative z-10 text-center px-4">
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 animate-fade-in-up">
                        LEADERSHIP
                    </h1>
                    <p className="text-xl text-gray-200 max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
                        Meet the visionaries driving Rockwheels Limited towards excellence
                    </p>
                </div>
            </section>

            {/* Category Filter */}
            <section className="py-12 px-4 md:px-6 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-wrap justify-center gap-4">
                        {[
                            { id: "all", label: "All Members", icon: UserGroupIcon },
                            { id: "leadership", label: "Leadership Team", icon: BriefcaseIcon },
                            { id: "advisory", label: "Advisory Board", icon: AcademicCapIcon },
                        ].map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setActiveCategory(category.id as typeof activeCategory)}
                                className={`flex cursor-pointer items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${activeCategory === category.id
                                    ? "bg-[#d4af37] text-white shadow-lg scale-105"
                                    : "bg-white text-gray-600 hover:bg-gray-100"
                                    }`}
                            >
                                <category.icon className="w-5 h-5" />
                                {category.label}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Grid */}
            <section className="py-16 px-4 md:px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            {activeCategory === "leadership"
                                ? "Leadership Team"
                                : activeCategory === "advisory"
                                    ? "Advisory Board"
                                    : "Our Team"}
                        </h2>
                        <div className="w-20 h-1 bg-[#d4af37] mx-auto rounded-full" />
                        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                            {activeCategory === "leadership"
                                ? "Meet the dedicated leaders steering our vision"
                                : activeCategory === "advisory"
                                    ? "Strategic advisors guiding our growth trajectory"
                                    : "A diverse team of experts committed to excellence"}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {filteredMembers.map((member, index) => (
                            <div
                                key={member.id}
                                onClick={() => setSelectedMember(member)}
                                className="group cursor-pointer"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                                    {/* Image Container */}
                                    <div className="relative h-72 overflow-hidden">
                                        <Image
                                            src={member.image}
                                            alt={member.name}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            width={300}
                                            height={300}
                                        />
                                        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    </div>

                                    {/* Content */}
                                    <div className="p-6 text-center">
                                        <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-[#d4af37] transition-colors">
                                            {member.name}
                                        </h3>
                                        <p className="text-sm text-[#d4af37] font-semibold mb-3">
                                            {member.position}
                                        </p>
                                        <div className="w-12 h-0.5 bg-gray-200 mx-auto mb-3 group-hover:bg-[#d4af37] transition-colors" />
                                        <p className="text-gray-500 text-sm line-clamp-2">
                                            {member.description.substring(0, 100)}...
                                        </p>
                                        <button className="mt-4 text-[#d4af37] text-sm font-semibold hover:underline">
                                            View Profile →
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Stats */}
            <section className="py-16 bg-linear-to-r from-gray-900 to-gray-800">
                <div className="max-w-7xl mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div className="space-y-2">
                            <div className="text-4xl md:text-5xl font-bold text-[#d4af37]">9+</div>
                            <div className="text-gray-300 font-medium">Team Members</div>
                        </div>
                        <div className="space-y-2">
                            <div className="text-4xl md:text-5xl font-bold text-[#d4af37]">20+</div>
                            <div className="text-gray-300 font-medium">Years Combined Experience</div>
                        </div>
                        <div className="space-y-2">
                            <div className="text-4xl md:text-5xl font-bold text-[#d4af37]">5+</div>
                            <div className="text-gray-300 font-medium">Countries Served</div>
                        </div>
                        <div className="space-y-2">
                            <div className="text-4xl md:text-5xl font-bold text-[#d4af37]">100+</div>
                            <div className="text-gray-300 font-medium">Projects Completed</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Modal Popup */}
            {selectedMember && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
                    onClick={() => setSelectedMember(null)}
                >
                    <div
                        className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl animate-scale-up max-h-[90vh] overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button
                            onClick={() => setSelectedMember(null)}
                            className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center text-gray-700 hover:bg-[#d4af37] hover:text-white transition-all duration-300"
                        >
                            <XMarkIcon className="w-5 h-5" />
                        </button>

                        {/* Modal Content */}
                        <div className="md:flex">
                            {/* Image Section */}
                            <div className="md:w-2/5 relative">
                                <div className="relative h-80 md:h-full">
                                    <Image
                                        src={selectedMember.image}
                                        alt={selectedMember.name}
                                        className="w-full h-full object-cover"
                                        width={300}
                                        height={300}
                                    />
                                    <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent md:bg-linear-to-r" />
                                </div>
                            </div>

                            {/* Info Section */}
                            <div className="md:w-3/5 p-6 md:p-8">
                                <div className="mb-2">
                                    <span className="inline-block px-3 py-1 text-xs font-semibold text-[#d4af37] bg-[#d4af37]/10 rounded-full">
                                        {selectedMember.category === "leadership" ? "Leadership" : "Advisory Board"}
                                    </span>
                                </div>
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
                                    {selectedMember.fullName}
                                </h2>
                                <p className="text-[#d4af37] font-semibold mb-4">{selectedMember.position}</p>

                                <div className="border-t border-gray-100 my-4" />

                                <div className="mb-6">
                                    <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-2">
                                        Biography
                                    </h4>
                                    <p className="text-gray-600 leading-relaxed text-sm">
                                        {selectedMember.description}
                                    </p>
                                </div>

                                {selectedMember.expertise && (
                                    <div className="mb-6">
                                        <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">
                                            Areas of Expertise
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedMember.expertise.map((skill, idx) => (
                                                <span
                                                    key={idx}
                                                    className="px-3 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full"
                                                >
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div className="flex gap-3 pt-2">
                                    {/* <button className="flex-1 px-4 py-2 bg-[#d4af37] text-gray-900 font-semibold rounded-lg hover:bg-[rgb(196,155,46)] transition-colors">
                                        Facebook
                                    </button> */}
                                    <button className="px-4 py-2 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-[#d4af37] hover:text-[#d4af37] transition-colors" onClick={() => window.open(selectedMember.socialLinks?.linkedin)}>
                                        LinkedIn
                                    </button>
                                    <button className="px-4 py-2 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-[#d4af37] hover:text-[#d4af37] transition-colors" onClick={() => window.open(selectedMember.socialLinks?.facebook)}>
                                        Facebook
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* CSS Animations */}
            <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scale-up {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
          opacity: 0;
          animation-fill-mode: forwards;
        }

        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }

        .animate-scale-up {
          animation: scale-up 0.3s ease-out forwards;
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
        </main>
    );
};

export default Team;