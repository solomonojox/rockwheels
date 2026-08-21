'use client'

import Image from "next/image";
import Link from "next/link";

const GOLD = "#d4af37";

const SERVICES = [
    { label: "Business Solutions & Services", href: "/business" },
    { label: "Asset Management", href: "/facility" },
    { label: "Transport and Logistics", href: "/transport" },
    { label: "Consultancy", href: "/consultancy" },
    { label: "Procurement and Supply", href: "/procurement-supply" },
    { label: "Project Management", href: "/project-management" },
    { label: "General Contract", href: "/general-contract" },
];

const QUICK_LINKS = [
    { label: "About Us", href: "/about" },
    { label: "Our Team", href: "/team" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
];

const SOCIALS = [
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/rockwheels-limited/",
        svg: (
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
            </svg>
        ),
    },
    {
        label: "YouTube",
        href: "https://www.youtube.com/@Rockwheels_Limited",
        svg: (
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.96-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
                <polygon fill="#1a1a1a" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
            </svg>
        ),
    },
    {
        label: "WhatsApp",
        href: "https://api.whatsapp.com/send?phone=2347044711024",
        svg: (
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
            </svg>
        ),
    },
    {
        label: "Email",
        href: "mailto:info@rockwheelsltd.com",
        svg: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
            </svg>
        ),
    },
    {
        label: "Instagram",
        href: "https://www.instagram.com/rockwheels_limited/",
        svg: (
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="17.5" cy="6.5" r="1" />
            </svg>
        ),
    },
];

export default function Footer() {
    return (
        <footer style={{ background: "#1a1a1a", color: "#fff", fontFamily: "'Gotham', 'Inter', sans-serif" }}>

            {/* ── Top strip ── */}
            <div style={{
                borderBottom: `1px solid ${GOLD}33`,
                padding: "48px clamp(24px, 6vw, 100px) 0",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: "48px 40px",
                // maxWidth: 1200,
                margin: "0 auto",
                paddingBottom: 48,
            }}
                className="container"
            >

                {/* Brand column */}
                <div style={{ gridColumn: "span 1" }}>
                    <Link href="/" style={{ display: "inline-block", marginBottom: 20 }}>
                        <Image
                            src="/images/logo.png"
                            alt="Rockwheels Limited"
                            style={{ width: 160, height: "auto" }}
                            width={160}
                            height={160}
                        />
                    </Link>
                    <p style={{ fontSize: 13.5, color: "#999", lineHeight: 1.75, maxWidth: 240 }}>
                        Where innovation meets reliability. Building a brighter future, thread by thread.
                    </p>

                    {/* Socials */}
                    <div style={{ display: "flex", gap: 10, marginTop: 28, flexWrap: "wrap" }}>
                        {SOCIALS.map((s) => (
                            <a
                                key={s.label}
                                href={s.href}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={s.label}
                                style={{
                                    width: 38, height: 38, borderRadius: 8,
                                    background: "#2a2a2a",
                                    border: "1px solid #333",
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    color: "#aaa",
                                    textDecoration: "none",
                                    transition: "background 0.2s, color 0.2s, border-color 0.2s",
                                }}
                                onMouseEnter={e => {
                                    const el = e.currentTarget as HTMLAnchorElement;
                                    el.style.background = `${GOLD}22`;
                                    el.style.borderColor = GOLD;
                                    el.style.color = GOLD;
                                }}
                                onMouseLeave={e => {
                                    const el = e.currentTarget as HTMLAnchorElement;
                                    el.style.background = "#2a2a2a";
                                    el.style.borderColor = "#333";
                                    el.style.color = "#aaa";
                                }}
                            >
                                {s.svg}
                            </a>
                        ))}
                    </div>
                </div>

                {/* Services column */}
                <div>
                    <h4 style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: GOLD, marginBottom: 20, fontWeight: 600 }}>
                        Services
                    </h4>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 11 }}>
                        {SERVICES.map((s) => (
                            <li key={s.href}>
                                <a href={s.href} style={{
                                    color: "#999", textDecoration: "none", fontSize: 13.5,
                                    display: "flex", alignItems: "center", gap: 6,
                                    transition: "color 0.15s",
                                }}
                                    onMouseEnter={e => (e.currentTarget.style.color = GOLD)}
                                    onMouseLeave={e => (e.currentTarget.style.color = "#999")}
                                >
                                    <span style={{ color: GOLD, fontSize: 10 }}>›</span>
                                    {s.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Quick links column */}
                <div>
                    <h4 style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: GOLD, marginBottom: 20, fontWeight: 600 }}>
                        Company
                    </h4>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 11 }}>
                        {QUICK_LINKS.map((l) => (
                            <li key={l.href}>
                                <a href={l.href} style={{
                                    color: "#999", textDecoration: "none", fontSize: 13.5,
                                    display: "flex", alignItems: "center", gap: 6,
                                    transition: "color 0.15s",
                                }}
                                    onMouseEnter={e => (e.currentTarget.style.color = GOLD)}
                                    onMouseLeave={e => (e.currentTarget.style.color = "#999")}
                                >
                                    <span style={{ color: GOLD, fontSize: 10 }}>›</span>
                                    {l.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact column */}
                <div>
                    <h4 style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: GOLD, marginBottom: 20, fontWeight: 600 }}>
                        Get in Touch
                    </h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                        {[
                            { icon: "📧", text: "info@rockwheelsltd.com", href: "mailto:info@rockwheelsltd.com" },
                            { icon: "📱", text: "+234 704 471 1024", href: "https://api.whatsapp.com/send?phone=2347044711024" },
                        ].map((c) => (
                            <a key={c.href} href={c.href} target="_blank" rel="noreferrer" style={{
                                display: "flex", alignItems: "center", gap: 10,
                                color: "#999", textDecoration: "none", fontSize: 13.5,
                                transition: "color 0.15s",
                            }}
                                onMouseEnter={e => (e.currentTarget.style.color = GOLD)}
                                onMouseLeave={e => (e.currentTarget.style.color = "#999")}
                            >
                                <span style={{
                                    width: 32, height: 32, borderRadius: 6,
                                    background: `${GOLD}18`, border: `1px solid ${GOLD}33`,
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    fontSize: 14, flexShrink: 0,
                                }}>{c.icon}</span>
                                {c.text}
                            </a>
                        ))}

                        <a href="/contact" style={{
                            display: "inline-flex", alignItems: "center", gap: 6,
                            marginTop: 8,
                            padding: "10px 20px", borderRadius: 6,
                            background: GOLD, color: "#fff",
                            fontWeight: 600, fontSize: 13, textDecoration: "none",
                            width: "fit-content",
                        }}>
                            Contact Us →
                        </a>
                    </div>
                </div>
            </div>

            {/* ── Bottom bar ── */}
            <div style={{
                maxWidth: 1200,
                margin: "0 auto",
                padding: "18px clamp(24px, 6vw, 100px)",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
            }}>
                <span style={{ fontSize: 12, color: "#555" }}>
                    © {new Date().getFullYear()}{" "}
                    {/* <a href="/" style={{ color: GOLD, textDecoration: "none" }}>Rockwheels Limited</a>. */}
                    {" "}All rights reserved.
                </span>
                <span style={{ fontSize: 12, color: "#444" }}>
                    Built with precision · Lagos, Nigeria
                </span>
            </div>
        </footer>
    );
}