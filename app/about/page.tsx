"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    ShieldCheckIcon,
    LightBulbIcon,
    ArrowsRightLeftIcon,
    HeartIcon,
    ChartBarIcon
} from "@heroicons/react/24/outline";

const About = () => {
    useEffect(() => {
        // Smooth scroll for anchor links
        const handleAnchorClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const link = target.closest('a');
            if (link && link.hash && link.hash.startsWith('#')) {
                e.preventDefault();
                const element = document.querySelector(link.hash);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }
        };
        document.addEventListener('click', handleAnchorClick);
        return () => document.removeEventListener('click', handleAnchorClick);
    }, []);

    const coreValues = [
        {
            icon: ShieldCheckIcon,
            title: "Leadership",
            description: "Inspiring leadership, fostering growth, guiding through challenges with proactive, innovative approaches.",
            color: "from-amber-500 to-yellow-500",
        },
        {
            icon: LightBulbIcon,
            title: "Innovation",
            description: "Core innovation drives continuous improvement, offering cutting-edge solutions for unparalleled value.",
            color: "from-blue-500 to-cyan-500",
        },
        {
            icon: ArrowsRightLeftIcon,
            title: "Flexibility",
            description: "Adaptability and responsiveness define our flexible, agile approach to dynamic landscapes.",
            color: "from-emerald-500 to-teal-500",
        },
        {
            icon: HeartIcon,
            title: "Ethical Integrity",
            description: "Transparency, honesty, accountability form our bedrock for ethical, trustworthy relationships.",
            color: "from-rose-500 to-pink-500",
        },
    ];

    const services = [
        "Business Solutions & Services",
        "Capacity Development",
        "Asset Management",
        "QHSES Consultancy & Training",
        "Logistics & Transportation",
        "Procurement & Supply",
        "Project Management",
        "General Contracts",
    ];

    return (
        <main className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="relative h-[70vh] min-h-125 flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 z-0"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                >
                    <div className="absolute inset-0 bg-black/60" />
                </div>
                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in-up">
                        Get to know about Rockwheels
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-200 animate-fade-in-up animation-delay-200">
                        Innovation meets reliability in every solution we deliver
                    </p>
                </div>
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                    <a href="#overview" className="text-white/70 hover:text-white transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                    </a>
                </div>
            </section>

            {/* Overview Section */}
            <section id="overview" className="py-20 px-4 md:px-6 bg-white">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="inline-block mb-4">
                        <span className="px-4 py-1 text-sm font-semibold text-[#d4af37] bg-[#d4af37]/10 rounded-full">
                            Who We Are
                        </span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                        About Us
                    </h2>
                    <div className="w-20 h-1 bg-[#d4af37] mx-auto mb-8 rounded-full" />
                    <p className="text-lg text-gray-600 leading-relaxed text-left md:text-center">
                        At Rockwheels Limited, we are a beacon of innovation and reliability, specializing in providing comprehensive
                        <span className="text-[#d4af37] font-semibold"> Business Solutions & Services</span>, Capacity Development,
                        Asset Management, QHSES Consultancy and training, Logistics & Transportation, Procurement & Supply,
                        Project Management and General Contracts. Our commitment to excellence sets us apart in the industry.
                        Our vision is to drive businesses to new heights, Our mission is to empower businesses through innovative
                        solutions, fostering growth, and ensuring long-term success.
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 md:px-6">
                    <div className="text-center mb-12">
                        <h3 className="text-sm font-semibold text-[#d4af37] uppercase tracking-wider mb-2">
                            What We Offer
                        </h3>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Comprehensive Solutions
                        </h2>
                        <div className="w-20 h-1 bg-[#d4af37] mx-auto mt-4 rounded-full" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {services.map((service, index) => (
                            <div
                                key={index}
                                className="group bg-white p-6 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                            >
                                <div className="w-12 h-12 bg-[#d4af37]/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#d4af37] transition-colors duration-300">
                                    <ChartBarIcon className="w-6 h-6 text-[#d4af37] group-hover:text-white transition-colors duration-300" />
                                </div>
                                <h3 className="font-semibold text-gray-900 mb-2">{service}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-20 px-4 md:px-6 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h3 className="text-sm font-semibold text-[#d4af37] uppercase tracking-wider mb-2">
                            OUR VALUES
                        </h3>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Defining who we are
                        </h2>
                        <div className="w-20 h-1 bg-[#d4af37] mx-auto mt-4 rounded-full" />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Vision & Mission */}
                        <div className="space-y-8">
                            <div className="bg-gray-50 p-8 rounded-2xl border-l-4 border-[#d4af37]">
                                <h3 className="text-2xl font-bold text-gray-900 mb-3">Our Vision</h3>
                                <p className="text-gray-600 text-lg">Empowering Businesses, Enabling Enduring Successes</p>
                            </div>
                            <div className="bg-gray-50 p-8 rounded-2xl border-l-4 border-[#d4af37]">
                                <h3 className="text-2xl font-bold text-gray-900 mb-3">Our Mission</h3>
                                <p className="text-gray-600 text-lg">
                                    Empowering businesses through innovative solutions, fostering growth, and ensuring long-term success in the face of challenges.
                                </p>
                            </div>
                            <div className="bg-linear-to-r from-amber-50 to-yellow-50 p-8 rounded-2xl">
                                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                                    Core Values: <span className="text-[#d4af37]">LIFE</span>
                                </h3>
                                <p className="text-gray-600">
                                    Embrace the LIFE acronym—Leadership, Innovation, Flexibility, and Ethical Integrity.
                                    It guides us through challenges, defines our values, and signifies a shared journey with
                                    clients and partners for success. Join us!
                                </p>
                            </div>
                        </div>

                        {/* Core Values Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {coreValues.map((value, index) => (
                                <div
                                    key={index}
                                    className="group relative overflow-hidden rounded-xl bg-white p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-b-4 border-[#d4af37]"
                                >
                                    <div className={`absolute inset-0 bg-linear-to-br ${value.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                                    <div className="relative">
                                        <div className="w-12 h-12 bg-[#d4af37]/10 rounded-xl flex items-center justify-center mb-4">
                                            <value.icon className="w-6 h-6 text-[#d4af37]" />
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                                        <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Company Section */}
            <section className="relative py-24 overflow-hidden">
                <div className="absolute inset-0">
                    <Image
                        src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                        alt="Office building"
                        className="w-full h-full object-cover"
                        width={300}
                        height={300}
                    />
                    <div className="absolute inset-0 bg-black/70" />
                </div>
                <div className="relative max-w-7xl mx-auto px-4 md:px-6 text-center">
                    <div className="inline-block mb-4">
                        <span className="px-4 py-1 text-sm font-semibold text-[#d4af37] bg-[#d4af37]/20 rounded-full backdrop-blur-sm">
                            OUR COMPANY
                        </span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Rockwheels Limited
                    </h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                        is ready to expand your business to world of possibilities
                    </p>
                    <div className="mt-8">
                        <a
                            href="#"
                            className="inline-flex items-center px-6 py-3 bg-[#d4af37] text-gray-900 font-semibold rounded-lg hover:bg-[#c49b2e] transition-colors"
                        >
                            Discover More
                            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </a>
                    </div>
                </div>
            </section>

            {/* CEO Quote Section */}
            <section className="py-20 px-4 md:px-6 bg-gray-50">
                <div className="max-w-6xl mx-auto">
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
                            <div className="md:col-span-1">
                                <div className="relative h-80 md:h-full">
                                    <Image
                                        src="/images/ceo/ceo.jpg"
                                        alt="Office building"
                                        className="w-full h-full object-cover"
                                        height={300}
                                        width={300}
                                    />
                                    <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent md:bg-linear-to-r" />
                                </div>
                            </div>
                            <div className="md:col-span-2 p-8 md:p-12">
                                <div className="mb-4">
                                    <svg className="w-10 h-10 text-[#d4af37] opacity-50" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                                    </svg>
                                </div>
                                <p className="text-gray-600 text-lg italic leading-relaxed mb-6">
                                    {`"Welcome to Rockwheels! As CEO, I embrace innovation, resilience, and sustainability.
                                        Explore our site to discover how we drive success through quality services. Join us in
                                        paving paths to lasting triumph. Whether client, partner, or curious visitor, your presence
                                        fuels our progress. Thanks for being a part of Rockwheels! Welcome to the Rockwheels experience!"`}
                                </p>
                                <div>
                                    <p className="font-bold text-gray-900">Founder, CEO and Member of Board of Directors (MBoD)</p>
                                    <p className="text-[#d4af37] text-sm mt-1">Rockwheels Limited</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { number: "8+", label: "Services Offered" },
                            { number: "50+", label: "Team Members" },
                            { number: "100+", label: "Happy Clients" },
                            { number: "5+", label: "Years of Excellence" },
                        ].map((stat, index) => (
                            <div key={index} className="space-y-2">
                                <div className="text-4xl md:text-5xl font-bold text-[#d4af37]">{stat.number}</div>
                                <div className="text-gray-600 font-medium">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-linear-to-r from-gray-900 to-gray-800">
                <div className="max-w-4xl mx-auto text-center px-4">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Ready to work with us?
                    </h2>
                    <p className="text-gray-300 text-lg mb-8">
                        {`Let's`} create something extraordinary together. Get in touch with our team today.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/contact"
                            className="px-8 py-3 bg-[#d4af37] text-gray-900 font-semibold rounded-lg hover:bg-[#c49b2e] transition-colors"
                        >
                            Contact Us
                        </Link>
                        <Link
                            href="/services"
                            className="px-8 py-3 bg-transparent border-2 border-[#d4af37] text-[#d4af37] font-semibold rounded-lg hover:bg-[#d4af37] hover:text-gray-900 transition-colors"
                        >
                            Our Services
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default About;