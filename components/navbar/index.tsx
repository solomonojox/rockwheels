"use client";

import { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

interface NavItem {
  label: string;
  href?: string;
  children?: NavItem[];
}

const GOLD = "#d4af37";

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    children: [
      { label: "Business Solutions & Services", href: "/business" },
      { label: "Asset Management", href: "/facility" },
      { label: "Transport and Logistics", href: "/transport" },
      { label: "Consultancy", href: "/consultancy" },
      { label: "Procurement and Supply", href: "/procurement-supply" },
      { label: "Project Management", href: "/project-management" },
      { label: "General Contract", href: "/general-contract" },
    ],
  },
  { label: "Our Team", href: "/team" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Gallery", href: "/gallery" },
];

// const SERVICE_ICONS: Record<string, string> = {
//   "Business Solutions & Services": "💼",
//   "Asset Management": "🏢",
//   "Transport and Logistics": "🚛",
//   "Consultancy": "📊",
//   "Procurement and Supply": "📦",
//   "Project Management": "✅",
//   "General Contract": "📋",
// };

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setIsOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
        setDropOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setTimeout(() => setIsOpen(false), 0); }, [pathname]);

  const isServiceActive = NAV_ITEMS.find(i => i.label === "Services")
    ?.children?.some(c => c.href === pathname);

  const isActive = (item: NavItem) =>
    item.href ? pathname === item.href : isServiceActive;

  return (
    <nav
      style={{
        position: "fixed", top: 0, left: 0, width: "100%", zIndex: 50,
        background: scrolled ? "rgba(255,255,255,0.97)" : "#fff",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.08)" : "none",
        borderBottom: scrolled ? "none" : "1px solid #f0ece3",
        transition: "all 0.3s ease",
        fontFamily: "'Gotham', 'Inter', sans-serif",
      }}
    >
      <div style={{ margin: "0 auto", padding: "0 clamp(16px, 4vw, 40px)" }} className="container">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: scrolled ? 64 : 72, transition: "height 0.3s" }}>

          {/* Logo */}
          <Link href="/" style={{ display: "inline-flex", flexShrink: 0 }}>
            <Image
              src="/images/logo.png" alt="Rockwheels"
              width={140}
              height={140}
              style={{ height: "auto", width: 140 }}
            />
          </Link>

          {/* Desktop nav */}
          <div style={{ display: "flex", alignItems: "center", gap: 4, flex: 1, justifyContent: "center" }}>
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);

              if (item.children) {
                return (
                  <div
                    key={item.label}
                    ref={dropRef}
                    style={{ position: "relative" }}
                    onMouseEnter={() => setDropOpen(true)}
                    onMouseLeave={() => setDropOpen(false)}
                  >
                    <button
                      onClick={() => setDropOpen(o => !o)}
                      style={{
                        display: "flex", alignItems: "center", gap: 4,
                        background: "none", border: "none", cursor: "pointer",
                        padding: "8px 12px",
                        fontSize: 14, fontWeight: 500,
                        color: active ? GOLD : "#374151",
                        position: "relative",
                        transition: "color 0.15s",
                      }}
                      onMouseEnter={e => { if (!active) e.currentTarget.style.color = GOLD; }}
                      onMouseLeave={e => { if (!active) e.currentTarget.style.color = "#374151"; }}
                    >
                      {item.label}
                      <ChevronDown
                        size={15}
                        style={{
                          transition: "transform 0.2s",
                          transform: dropOpen ? "rotate(180deg)" : "rotate(0deg)",
                          color: active ? GOLD : "inherit",
                        }}
                      />
                      {/* Active underline */}
                      {active && (
                        <span style={{
                          position: "absolute", bottom: 2, left: 12, right: 12,
                          height: 2, background: GOLD, borderRadius: 2,
                        }} />
                      )}
                    </button>

                    {/* Dropdown */}
                    <div style={{
                      position: "absolute", top: "calc(100% + 8px)", left: "50%",
                      background: "#fff",
                      border: "1px solid #f0ece3",
                      borderTop: `3px solid ${GOLD}`,
                      borderRadius: "0 0 12px 12px",
                      padding: "8px",
                      minWidth: 272,
                      boxShadow: "0 16px 40px rgba(0,0,0,0.1)",
                      opacity: dropOpen ? 1 : 0,
                      visibility: dropOpen ? "visible" : "hidden",
                      transform: dropOpen
                        ? "translateX(-50%) translateY(0)"
                        : "translateX(-50%) translateY(-6px)",
                      transition: "opacity 0.2s, transform 0.2s, visibility 0.2s",
                    }}>
                      {item.children.map((child) => {
                        const childActive = pathname === child.href;
                        return (
                          <Link
                            key={child.href}
                            href={child.href!}
                            style={{
                              display: "flex", alignItems: "center", gap: 10,
                              padding: "9px 12px", borderRadius: 8,
                              textDecoration: "none",
                              fontSize: 13.5,
                              fontWeight: childActive ? 600 : 400,
                              color: childActive ? GOLD : "#4b5563",
                              background: childActive ? `${GOLD}12` : "transparent",
                              borderLeft: childActive ? `3px solid ${GOLD}` : "3px solid transparent",
                              transition: "all 0.12s",
                            }}
                            onMouseEnter={e => {
                              if (!childActive) {
                                e.currentTarget.style.background = `${GOLD}0e`;
                                e.currentTarget.style.color = GOLD;
                              }
                            }}
                            onMouseLeave={e => {
                              if (!childActive) {
                                e.currentTarget.style.background = "transparent";
                                e.currentTarget.style.color = "#4b5563";
                              }
                            }}
                          >
                            {/* <span style={{
                              width: 28, height: 28, borderRadius: 6,
                              background: childActive ? `${GOLD}22` : "#f7f5f0",
                              display: "flex", alignItems: "center", justifyContent: "center",
                              fontSize: 13, flexShrink: 0,
                            }}>
                              {SERVICE_ICONS[child.label] ?? "›"}
                            </span> */}
                            {child.label}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href!}
                  style={{
                    position: "relative",
                    padding: "8px 12px",
                    fontSize: 14, fontWeight: 500,
                    color: active ? GOLD : "#374151",
                    textDecoration: "none",
                    transition: "color 0.15s",
                  }}
                  onMouseEnter={e => { if (!active) e.currentTarget.style.color = GOLD; }}
                  onMouseLeave={e => { if (!active) e.currentTarget.style.color = active ? GOLD : "#374151"; }}
                >
                  {item.label}
                  {/* Active underline */}
                  <span style={{
                    position: "absolute", bottom: 2, left: 12, right: 12,
                    height: 2, background: GOLD, borderRadius: 2,
                    opacity: active ? 1 : 0,
                    transform: active ? "scaleX(1)" : "scaleX(0)",
                    transition: "opacity 0.2s, transform 0.2s",
                    transformOrigin: "left",
                  }} />
                </Link>
              );
            })}
          </div>

          {/* CTA */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
            <Link
              href="/contact"
              style={{
                padding: "10px 22px", borderRadius: 7,
                background: GOLD, color: "#fff",
                fontSize: 13.5, fontWeight: 600,
                textDecoration: "none",
                letterSpacing: "0.02em",
                transition: "opacity 0.15s, transform 0.15s",
                display: "inline-block",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.opacity = "0.88";
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.opacity = "1";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Get Quote
            </Link>

            {/* Hamburger */}
            <button
              onClick={() => setIsOpen(o => !o)}
              aria-label="Toggle menu"
              style={{
                display: "none",
                background: "none", border: "1px solid #e5e0d5",
                borderRadius: 7, padding: "7px", cursor: "pointer",
                color: "#374151",
                alignItems: "center", justifyContent: "center",
              }}
              className="mobile-toggle"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div style={{
          overflow: "hidden",
          maxHeight: isOpen ? "100vh" : 0,
          opacity: isOpen ? 1 : 0,
          transition: "max-height 0.35s ease, opacity 0.25s ease",
          borderTop: isOpen ? "1px solid #f0ece3" : "none",
        }}>
          <div style={{ padding: "12px 0 20px", display: "flex", flexDirection: "column", gap: 2 }}>
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              if (item.children) {
                return (
                  <div key={item.label}>
                    <button
                      onClick={() => setMobileServicesOpen(o => !o)}
                      style={{
                        display: "flex", alignItems: "center", justifyContent: "space-between",
                        width: "100%", background: "none", border: "none", cursor: "pointer",
                        padding: "11px 12px", borderRadius: 8,
                        fontSize: 14, fontWeight: 600,
                        color: active ? GOLD : "#374151",
                        borderLeft: active ? `3px solid ${GOLD}` : "3px solid transparent",
                      }}
                    >
                      {item.label}
                      <ChevronDown size={16} style={{
                        transform: mobileServicesOpen ? "rotate(180deg)" : "rotate(0)",
                        transition: "transform 0.2s", color: GOLD,
                      }} />
                    </button>
                    <div style={{
                      overflow: "hidden",
                      maxHeight: mobileServicesOpen ? 600 : 0,
                      transition: "max-height 0.3s ease",
                      paddingLeft: 12,
                    }}>
                      {item.children.map(child => {
                        const childActive = pathname === child.href;
                        return (
                          <Link
                            key={child.href}
                            href={child.href!}
                            style={{
                              display: "flex", alignItems: "center", gap: 8,
                              padding: "9px 12px", borderRadius: 8, margin: "2px 0",
                              fontSize: 13.5, fontWeight: childActive ? 600 : 400,
                              color: childActive ? GOLD : "#6b7280",
                              background: childActive ? `${GOLD}12` : "transparent",
                              textDecoration: "none",
                              borderLeft: childActive ? `3px solid ${GOLD}` : "3px solid transparent",
                            }}
                          >
                            {/* <span style={{ fontSize: 14 }}>{SERVICE_ICONS[child.label] ?? "›"}</span> */}
                            {child.label}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href!}
                  style={{
                    display: "block", padding: "11px 12px", borderRadius: 8,
                    fontSize: 14, fontWeight: active ? 600 : 500,
                    color: active ? GOLD : "#374151",
                    background: active ? `${GOLD}0e` : "transparent",
                    textDecoration: "none",
                    borderLeft: active ? `3px solid ${GOLD}` : "3px solid transparent",
                  }}
                >
                  {item.label}
                </Link>
              );
            })}

            <Link
              href="/contact"
              style={{
                display: "block", marginTop: 8,
                padding: "12px", borderRadius: 8, textAlign: "center",
                background: GOLD, color: "#fff",
                fontWeight: 600, fontSize: 14, textDecoration: "none",
              }}
            >
              Get Quote
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .mobile-toggle { display: flex !important; }
          nav > div > div > div:nth-child(2) { display: none !important; }
        }
      `}</style>
    </nav>
  );
}