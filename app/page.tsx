"use client";

import { useEffect, useRef, useState } from "react";

const GOLD = "#d4af37";
// const GOLD_DARK = "#b8941e";

const CORE_VALUES = [
  {
    icon: "👥",
    title: "Leadership",
    desc: "Inspiring leadership, fostering growth, guiding through challenges with proactive, innovative approaches.",
  },
  {
    icon: "💡",
    title: "Innovation",
    desc: "Core innovation drives continuous improvement, offering cutting-edge solutions for unparalleled value.",
  },
  {
    icon: "🚀",
    title: "Flexibility",
    desc: "Adaptability and responsiveness define our flexible, agile approach to dynamic landscapes.",
  },
  {
    icon: "🤝",
    title: "Ethical Integrity",
    desc: "Transparency, honesty, accountability form our bedrock for ethical, trustworthy relationships.",
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, visible } = useInView();
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <main style={{ fontFamily: "'Gotham', 'Inter', sans-serif", background: "#f7f5f0", color: "#1a1a1a", overflowX: "hidden" }}>

      {/* ── Hero ── */}
      <section style={{ position: "relative", height: "100svh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 0 }}
        >
          <source src="/video/intro3_3.mp4" type="video/mp4" />
        </video>

        {/* Overlay — kept dark since it sits on the video */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.6) 100%)", zIndex: 1 }} />

        {/* Hero content */}
        <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "0 24px", maxWidth: 900 }}>
          <div style={{
            display: "inline-block", marginBottom: 20,
            padding: "6px 18px", borderRadius: 40,
            border: `1px solid ${GOLD}99`,
            color: GOLD, fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase" as const,
          }}>
            Where innovation meets reliability
          </div>
          <h1 style={{
            fontSize: "clamp(2.8rem, 8vw, 6rem)",
            fontWeight: 700, letterSpacing: "-0.02em",
            lineHeight: 1.05, margin: "0 0 24px",
            textTransform: "uppercase" as const,
            color: "#fff",
          }}>
            Welcome to <span style={{ color: GOLD }}>Rockwheels</span>
          </h1>
          <p style={{ fontSize: "clamp(1rem, 2.5vw, 1.3rem)", color: "rgba(255,255,255,0.8)", maxWidth: 560, margin: "0 auto 40px" }}>
            An innovation and sustainability organization building a brighter future — thread by thread.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" as const }}>
            <a href="/about" style={{
              padding: "14px 32px", borderRadius: 6,
              background: GOLD, color: "#fff",
              fontWeight: 600, fontSize: 14, textDecoration: "none",
              letterSpacing: "0.03em",
            }}>
              Discover More
            </a>
            <a href="/contact" style={{
              padding: "14px 32px", borderRadius: 6,
              border: "1px solid rgba(255,255,255,0.5)",
              color: "#fff", fontWeight: 500, fontSize: 14, textDecoration: "none",
            }}>
              Get in Touch →
            </a>
          </div>
        </div>
      </section>

      {/* ── Sustainability ── */}
      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", minHeight: 520 }}>
        <div style={{
          background: "url('/images/img1.jpg') center/cover no-repeat",
          minHeight: 400,
        }} />

        <div style={{
          background: "#fff",
          display: "flex", alignItems: "center",
          padding: "clamp(40px, 8vw, 80px) clamp(32px, 6vw, 80px)",
          borderTop: `4px solid ${GOLD}`,
        }}>
          <FadeUp>
            <p style={{ fontSize: 11, letterSpacing: "0.12em", color: GOLD, textTransform: "uppercase" as const, marginBottom: 16, fontWeight: 600 }}>Sustainability</p>
            <h2 style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)", fontWeight: 700, lineHeight: 1.2, marginBottom: 20, maxWidth: 480, color: "#1a1a1a" }}>
              Empowering Communities, Driving Innovation and Positive Change
            </h2>
            <div style={{ width: 48, height: 3, background: GOLD, marginBottom: 24, borderRadius: 2 }} />
            <p style={{ color: "#555", lineHeight: 1.8, fontSize: 15, maxWidth: 440 }}>
              Rockwheels is an innovation and sustainability organization, weaving social responsibility into the fabric of our business success, building a bright future, thread by thread.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* ── Leadership ── */}
      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", minHeight: 520 }}>
        <div style={{
          background: `#fdf9ee`,
          borderLeft: `4px solid ${GOLD}`,
          display: "flex", alignItems: "center",
          padding: "clamp(40px, 8vw, 80px) clamp(32px, 6vw, 80px)",
          order: 0,
        }}>
          <FadeUp delay={100}>
            <p style={{ fontSize: 11, letterSpacing: "0.12em", color: GOLD, textTransform: "uppercase" as const, marginBottom: 16, fontWeight: 600 }}>Leadership</p>
            <h2 style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)", fontWeight: 700, lineHeight: 1.2, marginBottom: 20, maxWidth: 480, color: "#1a1a1a" }}>
              Committed to Excellence and Innovation
            </h2>
            <div style={{ width: 48, height: 3, background: GOLD, marginBottom: 24, borderRadius: 2 }} />
            <p style={{ color: "#555", lineHeight: 1.8, fontSize: 15, maxWidth: 440, marginBottom: 32 }}>
              Consistently acknowledged, our leadership team is renowned for their unwavering dedication to fostering innovation and sustainability. Their commitment reflects a steadfast focus on what truly matters.
            </p>
            <a href="/team" style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "13px 28px", borderRadius: 6,
              background: GOLD, color: "#fff",
              fontWeight: 600, fontSize: 14, textDecoration: "none",
            }}>
              Meet Our Leaders <span>→</span>
            </a>
          </FadeUp>
        </div>

        <div style={{
          background: "url('/images/img4.jpg') center/cover no-repeat",
          minHeight: 400,
          order: 1,
        }} />
      </section>

      {/* ── Core Values ── */}
      <section style={{ padding: "clamp(60px, 10vw, 120px) clamp(20px, 5vw, 80px)", background: "#f7f5f0" }}>
        <FadeUp>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <p style={{ fontSize: 11, letterSpacing: "0.12em", color: GOLD, textTransform: "uppercase" as const, marginBottom: 12, fontWeight: 600 }}>
              What drives us
            </p>
            <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 700, letterSpacing: "-0.01em", color: "#1a1a1a" }}>
              Our Core Values
            </h2>
          </div>
        </FadeUp>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 24,
          maxWidth: 1100,
          margin: "0 auto",
        }}>
          {CORE_VALUES.map((val, i) => (
            <FadeUp key={val.title} delay={i * 80}>
              <div
                style={{
                  background: "#fff",
                  border: "1px solid #e8e2d6",
                  borderRadius: 12,
                  padding: "36px 28px",
                  transition: "border-color 0.2s, transform 0.2s, box-shadow 0.2s",
                  cursor: "default",
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = GOLD;
                  el.style.transform = "translateY(-4px)";
                  el.style.boxShadow = `0 12px 32px ${GOLD}22`;
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = "#e8e2d6";
                  el.style.transform = "translateY(0)";
                  el.style.boxShadow = "none";
                }}
              >
                <div style={{
                  width: 52, height: 52, borderRadius: 10,
                  background: `${GOLD}18`,
                  border: `1px solid ${GOLD}44`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 22, marginBottom: 20,
                }}>
                  {val.icon}
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 10, color: "#1a1a1a" }}>
                  {val.title}
                </h3>
                <p style={{ fontSize: 14, color: "#777", lineHeight: 1.75 }}>
                  {val.desc}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section style={{
        margin: "0 clamp(20px, 5vw, 80px) clamp(60px, 8vw, 100px)",
        borderRadius: 16,
        background: `linear-gradient(135deg, #1576ff 0%, #1576ff 100%)`,
        padding: "clamp(40px, 6vw, 72px) clamp(32px, 6vw, 80px)",
        display: "flex",
        flexWrap: "wrap" as const,
        alignItems: "center",
        justifyContent: "space-between",
        gap: 32,
      }}>
        <FadeUp>
          <h2 style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 700, maxWidth: 520, margin: 0, color: "#fff" }}>
            Ready to work with a team that delivers?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.75)", marginTop: 10, fontSize: 15 }}>
            {`Let's`} build something remarkable together.
          </p>
        </FadeUp>
        <FadeUp delay={100}>
          <a href="/contact" style={{
            display: "inline-block",
            padding: "16px 40px", borderRadius: 8,
            background: "#fff", color: '#1576ff',
            fontWeight: 700, fontSize: 15, textDecoration: "none",
            letterSpacing: "0.02em",
            flexShrink: 0,
          }}>
            Contact Us →
          </a>
        </FadeUp>
      </section>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }
      `}</style>
    </main>
  );
}