"use client";

import { useState, FormEvent } from "react";
import {
    MapPinIcon,
    PhoneIcon,
    EnvelopeIcon,
    ClockIcon,
} from "@heroicons/react/24/outline";
import { LiaLinkedin } from "react-icons/lia";
import { BsInstagram, BsWhatsapp, BsYoutube } from "react-icons/bs";

interface FormData {
    fullName: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
    agreed: boolean;
}

const Contact = () => {
    const [formData, setFormData] = useState<FormData>({
        fullName: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        agreed: false,
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<{
        type: "success" | "error" | null;
        message: string;
    }>({ type: null, message: "" });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus({ type: null, message: "" });

        // Simulate API call - Replace with your actual endpoint
        try {
            await new Promise((resolve) => setTimeout(resolve, 1500));
            console.log("Form submitted:", formData);
            setSubmitStatus({
                type: "success",
                message: "Thank you! We'll get back to you soon.",
            });
            setFormData({
                fullName: "",
                email: "",
                phone: "",
                subject: "",
                message: "",
                agreed: false,
            });
        } catch (error) {
            console.log(error)
            setSubmitStatus({
                type: "error",
                message: "Something went wrong. Please try again.",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const contactInfo = [
        {
            icon: MapPinIcon,
            title: "ADDRESS",
            details: "Efon Alaye Street, Ojodu Berger, Ikeja, Lagos State, Nigeria",
            color: "from-amber-500 to-yellow-500",
        },
        {
            icon: PhoneIcon,
            title: "PHONE",
            details: "+234 7044711024",
            href: "tel:+2347044711024",
            color: "from-emerald-500 to-teal-500",
        },
        {
            icon: EnvelopeIcon,
            title: "EMAIL",
            details: "info@rockwheelsltd.com",
            href: "mailto:info@rockwheelsltd.com",
            color: "from-blue-500 to-cyan-500",
        },
        {
            icon: ClockIcon,
            title: "BUSINESS HOURS",
            details: "Monday - Friday: 9:00 AM - 6:00 PM",
            color: "from-purple-500 to-pink-500",
        },
    ];

    return (
        <main className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="relative h-[50vh] min-h-100 flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 z-0"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                >
                    <div className="absolute inset-0 bg-black/50" />
                </div>
                <div className="relative z-10 text-center px-4">
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 animate-fade-in-up">
                        Contact Us
                    </h1>
                    <p className="text-xl text-white max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
                        {`We're`} here to answer your questions and discuss your next project
                    </p>
                </div>
            </section>

            {/* Contact Section */}
            <section className="py-20 px-4 md:px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Contact Info Cards */}
                        <div className="lg:col-span-1 space-y-6">
                            <div className="bg-gray-50 rounded-2xl p-6 mb-6">
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                    Get in Touch
                                </h3>
                                <p className="text-gray-600">
                                    Have a project in mind? Send a message and {`we'll`} get back to
                                    you.
                                </p>
                            </div>

                            {contactInfo.map((info, index) => (
                                <div
                                    key={index}
                                    className="group bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border-l-4 border-[#d4af37]"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-[#d4af37]/10 rounded-xl flex items-center justify-center shrink-0">
                                            <info.icon className="w-6 h-6 text-[#d4af37]" />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-semibold text-[#d4af37] uppercase tracking-wider mb-1">
                                                {info.title}
                                            </h4>
                                            {info.href ? (
                                                <a
                                                    href={info.href}
                                                    className="text-gray-700 hover:text-[#d4af37] transition-colors font-medium"
                                                >
                                                    {info.details}
                                                </a>
                                            ) : (
                                                <p className="text-gray-700">{info.details}</p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {/* Social Links */}
                            <div className="bg-gray-50 rounded-2xl p-6">
                                <h4 className="font-semibold text-gray-900 mb-4">Follow Us</h4>
                                <div className="flex gap-4">
                                    {[
                                        { icon: LiaLinkedin, href: "https://www.linkedin.com/company/rockwheels-limited/" },
                                        { icon: BsYoutube, href: "https://www.youtube.com/@Rockwheels_Limited" },
                                        { icon: BsWhatsapp, href: "https://api.whatsapp.com/send?phone=2347044711024" },
                                        { icon: BsInstagram, href: "https://www.instagram.com/rockwheels_limited/" },
                                    ].map((social, idx) => (
                                        <a
                                            key={idx}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-600 hover:bg-[#d4af37] hover:text-white transition-all duration-300 shadow-sm"
                                        >
                                            <social.icon className={`text-xl`} />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                                <div className="bg-linear-to-r from-gray-900 to-gray-800 px-8 py-6">
                                    <h3 className="text-2xl font-bold text-white">Send Us a Message</h3>
                                    <p className="text-gray-300 mt-1">
                                        Fill out the form below and {`we'll`} respond within 24 hours
                                    </p>
                                </div>

                                <form onSubmit={handleSubmit} className="p-8">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Your Name *
                                            </label>
                                            <input
                                                type="text"
                                                name="fullName"
                                                value={formData.fullName}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent outline-none transition-all"
                                                placeholder="John Doe"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Email Address *
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent outline-none transition-all"
                                                placeholder="john@example.com"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Phone Number (Optional)
                                            </label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent outline-none transition-all"
                                                placeholder="+234 XXX XXX XXXX"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Subject *
                                            </label>
                                            <input
                                                type="text"
                                                name="subject"
                                                value={formData.subject}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent outline-none transition-all"
                                                placeholder="New Project Inquiry"
                                            />
                                        </div>
                                    </div>

                                    <div className="mt-6">
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Message *
                                        </label>
                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows={5}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent outline-none transition-all resize-none"
                                            placeholder="Tell us about your project..."
                                        />
                                    </div>

                                    <div className="mt-6 flex items-center gap-3">
                                        <input
                                            type="checkbox"
                                            name="agreed"
                                            checked={formData.agreed}
                                            onChange={handleChange}
                                            required
                                            className="w-5 h-5 text-[#d4af37] rounded border-gray-300 focus:ring-[#d4af37]"
                                        />
                                        <label className="text-gray-600">
                                            I agree to the{" "}
                                            <a href="#" className="text-[#d4af37] hover:underline">
                                                terms and conditions
                                            </a>
                                        </label>
                                    </div>

                                    {submitStatus.type && (
                                        <div
                                            className={`mt-4 p-4 rounded-lg ${submitStatus.type === "success"
                                                ? "bg-green-50 text-green-800 border border-green-200"
                                                : "bg-red-50 text-red-800 border border-red-200"
                                                }`}
                                        >
                                            {submitStatus.message}
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="mt-6 w-full md:w-auto px-8 py-3 bg-[#d4af37] text-gray-900 font-semibold rounded-lg hover:bg-[#c49b2e] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <svg
                                                    className="animate-spin h-5 w-5 text-gray-900"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <circle
                                                        className="opacity-25"
                                                        cx="12"
                                                        cy="12"
                                                        r="10"
                                                        stroke="currentColor"
                                                        strokeWidth="4"
                                                    />
                                                    <path
                                                        className="opacity-75"
                                                        fill="currentColor"
                                                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                                    />
                                                </svg>
                                                Sending...
                                            </>
                                        ) : (
                                            "Send Message"
                                        )}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="py-12 px-4 md:px-6 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-8">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                            Find Us Here
                        </h2>
                        <div className="w-20 h-1 bg-[#d4af37] mx-auto mt-4 rounded-full" />
                    </div>
                    <div className="rounded-2xl overflow-hidden shadow-lg h-100">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.048065270384!2d3.350207074056612!3d6.672789322541137!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b923f6a0f8e69%3A0x3e8f6b8f5c8b6f6f!2sOjodu%20Berger%2C%20Lagos!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Rockwheels Location Map"
                        ></iframe>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-16 px-4 md:px-6 bg-white">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-gray-600 mb-12">
                        Find quick answers to common questions about our services
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                        {[
                            {
                                q: "How quickly can I expect a response?",
                                a: "We typically respond within 24 hours during business days.",
                            },
                            {
                                q: "Do you offer international consultations?",
                                a: "Yes, we provide virtual consultations for international clients.",
                            },
                            {
                                q: "What is your typical project timeline?",
                                a: "Project timelines vary based on scope. We'll provide an estimate after initial consultation.",
                            },
                            {
                                q: "Do you provide ongoing support?",
                                a: "Yes, we offer comprehensive post-project support and maintenance.",
                            },
                        ].map((faq, index) => (
                            <div key={index} className="bg-gray-50 p-6 rounded-xl">
                                <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                                <p className="text-gray-600">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Contact;