"use client";

import Link from "next/link";
import Image from "next/image";

const ArrowUpRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 20% 50%, rgba(99,78,255,0.14) 0%, transparent 55%), radial-gradient(ellipse at 80% 20%, rgba(255,107,61,0.09) 0%, transparent 45%), radial-gradient(ellipse at 60% 80%, rgba(78,166,255,0.07) 0%, transparent 40%), linear-gradient(135deg, #0b0d1a 0%, #0e1028 60%, #0b0d1a 100%)",
        paddingTop: "6rem",
      }}
    >
      {/* Background Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Glow orbs */}
        <div
          className="particle"
          style={{
            width: "280px",
            height: "280px",
            top: "5%",
            left: "5%",
            background: "radial-gradient(circle, rgba(255,107,61,0.12), transparent 70%)",
          }}
        />
        <div
          className="particle"
          style={{
            width: "350px",
            height: "350px",
            top: "20%",
            right: "10%",
            background: "radial-gradient(circle, rgba(120,100,255,0.10), transparent 70%)",
          }}
        />
        <div
          className="particle"
          style={{
            width: "200px",
            height: "200px",
            bottom: "15%",
            left: "30%",
            background: "radial-gradient(circle, rgba(78,200,255,0.09), transparent 70%)",
          }}
        />
        <div
          className="particle"
          style={{
            width: "150px",
            height: "150px",
            bottom: "30%",
            right: "25%",
            background: "radial-gradient(circle, rgba(255,150,200,0.08), transparent 70%)",
          }}
        />
        {/* Small dot particles */}
        {[
          { top: "15%", left: "20%", color: "#ff6b3d", size: 6 },
          { top: "70%", left: "8%", color: "#7864ff", size: 4 },
          { top: "40%", right: "5%", color: "#4ec8ff", size: 5 },
          { bottom: "20%", right: "15%", color: "#ff96c8", size: 4 },
          { top: "55%", left: "45%", color: "#ffbb3d", size: 3 },
        ].map((p, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              background: p.color,
              top: p.top,
              left: (p as any).left,
              right: (p as any).right,
              bottom: (p as any).bottom,
              opacity: 0.7,
              filter: "blur(0.5px)",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full" style={{ maxWidth: "72rem", margin: "0 auto", padding: "3rem 1.5rem" }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* LEFT COLUMN */}
          <div style={{ animationDelay: "0.1s" }} className="animate-fade-in-up">
            {/* Hello badge */}
            <div className="flex items-center gap-2 mb-6">
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "rgba(30,33,60,0.85)",
                  border: "1px solid rgba(255,107,61,0.25)",
                  borderRadius: "9999px",
                  padding: "0.4rem 1rem",
                  backdropFilter: "blur(10px)",
                }}
              >
                {/* Spark icon */}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#ff6b3d">
                  <path d="M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5z" />
                  <path d="M19 14l.8 2.4 2.4.8-2.4.8-.8 2.4-.8-2.4-2.4-.8 2.4-.8z" opacity="0.6" />
                  <path d="M5 16l.5 1.5 1.5.5-1.5.5-.5 1.5-.5-1.5-1.5-.5 1.5-.5z" opacity="0.5" />
                </svg>
                <span
                  style={{
                    color: "#ff9a6c",
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    fontFamily: "DM Sans, sans-serif",
                    letterSpacing: "0.05em",
                  }}
                >
                  Hello!
                </span>
              </div>
            </div>

            {/* Headline */}
            <h1
              style={{
                fontFamily: "Playfair Display, serif",
                lineHeight: 1.1,
                marginBottom: "1.5rem",
              }}
            >
              <span
                style={{
                  display: "block",
                  fontSize: "clamp(2.5rem, 5vw, 4rem)",
                  fontWeight: 700,
                  color: "#ffffff",
                }}
              >
                I&apos;m
              </span>
              <span
                style={{
                  display: "block",
                  fontSize: "clamp(3rem, 7vw, 5.5rem)",
                  fontWeight: 800,
                  color: "#ff6b3d",
                  lineHeight: 1.05,
                }}
              >
                Vignesh Kumar,
              </span>
              <span
                style={{
                  display: "block",
                  fontSize: "clamp(2rem, 4.5vw, 3.5rem)",
                  fontWeight: 700,
                  color: "#ffffff",
                }}
              >
                Web Developer
              </span>
            </h1>

            {/* Description */}
            <p
              style={{
                color: "#8892b0",
                fontSize: "1rem",
                lineHeight: 1.75,
                maxWidth: "480px",
                marginBottom: "2.5rem",
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              I specialize in building high-performing digital experiences using WordPress, Shopify, and Framer. From custom e-commerce solutions and web hosting to SEO optimization and performance enhancement, I help businesses create fast, scalable, and conversion-focused websites. Let&apos;s build something innovative together.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/portfolio"
                className="btn-pill btn-coral"
                style={{
                  padding: "0.85rem 2rem",
                  fontSize: "0.95rem",
                  fontFamily: "DM Sans, sans-serif",
                  textDecoration: "none",
                  boxShadow: "0 8px 25px rgba(255,107,61,0.35)",
                }}
              >
                Projects
                <ArrowUpRight />
              </Link>
              <a
                href="mailto:vigneshkumar.s2002@gmail.com"
                className="btn-pill btn-dark"
                style={{
                  padding: "0.85rem 2rem",
                  fontSize: "0.95rem",
                  fontFamily: "DM Sans, sans-serif",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                }}
              >
                Hire Me
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div
            className="relative flex justify-center items-center"
            style={{ minHeight: "480px" }}
          >
            {/* Concentric circle wires */}
            {[340, 280, 220].map((size, i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  width: size,
                  height: size,
                  borderRadius: "50%",
                  border: `1px solid rgba(255,255,255,${0.05 - i * 0.012})`,
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  pointerEvents: "none",
                }}
              />
            ))}

            {/* Profile Image */}
            <div
              className="animate-float"
              style={{ position: "relative", zIndex: 10 }}
            >
              <div
                style={{
                  width: "360px",
                  height: "420px",
                  borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
                  overflow: "hidden",
                  border: "3px solid rgba(255,107,61,0.3)",
                  background: "linear-gradient(180deg, #1a1d35 0%, #13152a 100%)",
                  position: "relative",
                }}
              >
                <Image
                  src="/images/hero-profile.jpeg"
                  alt="Vignesh Kumar — Web Developer"
                  fill
                  sizes="(max-width: 1024px) 100vw, 360px"
                  style={{ objectFit: "cover", objectPosition: "center top" }}
                  priority
                />
                {/* Coral gradient overlay at bottom */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: "40%",
                    background:
                      "linear-gradient(to top, rgba(11,13,26,0.6), transparent)",
                    pointerEvents: "none",
                  }}
                />
              </div>

              {/* Experience badge */}
              <div
                style={{
                  position: "absolute",
                  top: "10%",
                  right: "-20px",
                  background: "#1a1d35",
                  border: "1px solid #252847",
                  borderRadius: "9999px",
                  padding: "0.75rem 1.25rem",
                  transform: "rotate(5deg)",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.4)",
                  zIndex: 20,
                }}
              >
                <div className="flex gap-0.5 mb-1">
                  {Array(5).fill(0).map((_, i) => (
                    <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="#ff6b3d">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <p
                  style={{
                    fontFamily: "Playfair Display, serif",
                    fontWeight: 800,
                    fontSize: "1.15rem",
                    color: "#fff",
                    lineHeight: 1.1,
                  }}
                >
                  3+ Years
                </p>
                <p style={{ color: "#8892b0", fontSize: "0.75rem", fontFamily: "DM Sans, sans-serif" }}>
                  Experience
                </p>
              </div>

              {/* Floating coral dot */}
              <div
                style={{
                  position: "absolute",
                  bottom: "15%",
                  left: "-15px",
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  background: "#ff6b3d",
                  boxShadow: "0 0 20px rgba(255,107,61,0.6)",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
