"use client";

import Image from "next/image";

const stats = [
  { value: "2.5+", label: "Years of Experience", accent: false },
  { value: "20+", label: "Project Completed", accent: true },
  { value: "10+", label: "Happy Customers", accent: false },
];

export default function WhyHireMeSection() {
  return (
    <section
      id="hire"
      style={{
        background: "#0b0d1a",
        padding: "6rem 1rem",
      }}
    >
      <div className="px-4 md:px-8" style={{ maxWidth: "72rem", margin: "0 auto" }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT: Text & Stats */}
          <div>
            <h2
              style={{
                fontFamily: "Playfair Display, serif",
                fontWeight: 800,
                fontSize: "clamp(2rem, 4vw, 2.8rem)",
                lineHeight: 1.15,
                marginBottom: "1.25rem",
              }}
            >
              <span style={{ color: "#fff" }}>Why </span>
              <span style={{ color: "#ff6b3d" }}>Hire Me?</span>
            </h2>

            <p
              style={{
                color: "#8892b0",
                fontSize: "0.95rem",
                lineHeight: 1.8,
                marginBottom: "2rem",
                fontFamily: "DM Sans, sans-serif",
                maxWidth: "480px",
              }}
            >
              I build modern, high-performing websites focused on delivering real business growth.
              My development approach combines clean design, fast loading performance, responsive
              layouts, and scalable architecture. From e-commerce stores to custom business websites,
              I focus on creating seamless user experiences that improve engagement and conversions.
              Every project is developed with performance, SEO, and long-term scalability in mind.
              My goal is to create digital experiences that are not only visually strong but also
              strategically built for results.
            </p>

            {/* Stats panel */}
            <div
              style={{
                background: "#13152a",
                border: "1px solid #252847",
                borderRadius: "1rem",
                padding: "1.5rem",
                marginBottom: "2rem",
              }}
            >
              <div className="grid grid-cols-3 divide-x divide-[#252847]">
                {stats.map((s) => (
                  <div key={s.label} className="text-center px-4 first:pl-0 last:pr-0">
                    <p
                      style={{
                        fontFamily: "Playfair Display, serif",
                        fontWeight: 800,
                        fontSize: "clamp(1.5rem, 3vw, 2rem)",
                        color: s.accent ? "#ff6b3d" : "#fff",
                        lineHeight: 1.1,
                      }}
                    >
                      {s.value}
                    </p>
                    <p
                      style={{
                        color: "#8892b0",
                        fontSize: "0.75rem",
                        fontFamily: "DM Sans, sans-serif",
                        marginTop: "0.25rem",
                        lineHeight: 1.4,
                      }}
                    >
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <a
              href="mailto:vigneshkumar.s2002@gmail.com"
              className="btn-pill btn-coral"
              style={{
                padding: "0.85rem 2rem",
                fontSize: "0.95rem",
                fontFamily: "DM Sans, sans-serif",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                boxShadow: "0 8px 25px rgba(255,107,61,0.35)",
              }}
            >
              Hire Me
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </a>
          </div>

          {/* RIGHT: Portrait */}
          <div className="flex justify-center">
            <div className="relative" style={{ width: "340px", height: "380px" }}>
              {/* Circular portrait */}
              <div
                style={{
                  width: "300px",
                  height: "300px",
                  borderRadius: "50%",
                  overflow: "hidden",
                  border: "4px solid #ff6b3d",
                  position: "absolute",
                  top: "40px",
                  left: "20px",
                  zIndex: 2,
                  boxShadow: "0 0 50px rgba(255,107,61,0.2)",
                }}
              >
                <Image
                  src="/images/about-profile.jpeg"
                  alt="Vignesh Kumar"
                  width={300}
                  height={300}
                  style={{ objectFit: "cover", width: "100%", height: "100%" }}
                />
              </div>

              {/* Coral blob top-left */}
              <div
                style={{
                  position: "absolute",
                  top: "0px",
                  left: "0px",
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  background: "#ff6b3d",
                  zIndex: 3,
                  opacity: 0.9,
                }}
              />

              {/* Yellow blob bottom-right */}
              <div
                style={{
                  position: "absolute",
                  bottom: "10px",
                  right: "10px",
                  width: "64px",
                  height: "64px",
                  borderRadius: "50%",
                  background: "#f5c842",
                  zIndex: 3,
                  opacity: 0.85,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
