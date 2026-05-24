"use client";

import Image from "next/image";

const services = [
  {
    title: "UI / UX Design",
    description:
      "Creating modern, user-focused interfaces with clean layouts, responsive structure, and seamless user experiences optimized for engagement and usability.",
    image: "/images/ui-ux-design.avif",
    alt: "UI UX Design workspace",
  },
  {
    title: "Web Design",
    description:
      "Designing visually impactful websites aligned with brand identity, business goals, and modern digital trends across all devices.",
    image: "/images/web-design.jpg",
    alt: "Web design setup",
  },
  {
    title: "Web Development",
    description:
      "Developing scalable, high-performance websites using WordPress, Shopify, Framer, and custom frontend technologies with a focus on speed, SEO, and conversions.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&h=280&fit=crop",
    alt: "Web development code",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      style={{
        background: "#0b0d1a",
        padding: "6rem 1rem",
      }}
    >
      <div className="px-4 md:px-8" style={{ maxWidth: "72rem", margin: "0 auto" }}>
        {/* Header */}
        <div className="text-center" style={{ marginBottom: "4.5rem" }}>
          <h2
            style={{
              fontFamily: "Playfair Display, serif",
              fontWeight: 800,
              fontSize: "clamp(2rem, 4vw, 2.8rem)",
              marginBottom: "1rem",
            }}
          >
            <span style={{ color: "#fff" }}>My </span>
            <span style={{ color: "#ff6b3d" }}>Services</span>
          </h2>
          <p
            style={{
              color: "#8892b0",
              fontSize: "0.95rem",
              maxWidth: "500px",
              margin: "0 auto",
              lineHeight: 1.75,
              fontFamily: "DM Sans, sans-serif",
            }}
          >
            From design to development — every service is built to deliver fast, scalable, and
            visually strong digital experiences that grow your business.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" style={{ marginBottom: "4rem" }}>
          {services.map((svc) => (
            <div
              key={svc.title}
              className="service-card"
              style={{
                background: "#13152a",
                border: "1px solid #252847",
                borderRadius: "1.25rem",
                overflow: "hidden",
              }}
            >
              {/* Card header */}
              <div
                style={{
                  padding: "1.25rem 1.5rem",
                  borderBottom: "1px solid #252847",
                }}
              >
                <h3
                  style={{
                    fontFamily: "Playfair Display, serif",
                    fontWeight: 700,
                    fontSize: "1.1rem",
                    color: "#fff",
                  }}
                >
                  {svc.title}
                </h3>
              </div>

              {/* Image with stack effect + corner button */}
              <div style={{ position: "relative", padding: "1rem 0.875rem 0.875rem" }}>
                {/* Stacked card behind — peeks above image */}
                <div
                  style={{
                    position: "absolute",
                    top: "0px",
                    left: "1.5rem",
                    right: "1.5rem",
                    height: "14px",
                    background: "rgba(255,107,61,0.18)",
                    border: "1px solid rgba(255,107,61,0.25)",
                    borderBottom: "none",
                    borderRadius: "0.75rem 0.75rem 0 0",
                    zIndex: 0,
                  }}
                />

                {/* Main image */}
                <div
                  style={{
                    position: "relative",
                    borderRadius: "0.75rem",
                    overflow: "hidden",
                    zIndex: 1,
                  }}
                >
                  <Image
                    src={svc.image}
                    alt={svc.alt}
                    width={500}
                    height={260}
                    style={{
                      width: "100%",
                      height: "200px",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />

                  {/* Bottom-right cutout */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: 0,
                      right: 0,
                      width: "56px",
                      height: "56px",
                      background: "#13152a",
                      borderTopLeftRadius: "50%",
                      zIndex: 2,
                    }}
                  />

                  {/* Coral arrow button */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "6px",
                      right: "6px",
                      width: "44px",
                      height: "44px",
                      borderRadius: "50%",
                      background: "#ff6b3d",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      zIndex: 3,
                      cursor: "pointer",
                      transition: "transform 0.2s, box-shadow 0.2s",
                      boxShadow: "0 4px 15px rgba(255,107,61,0.4)",
                    }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Card body text */}
              <div style={{ padding: "0.75rem 1.5rem 1.5rem" }}>
                <p
                  style={{
                    color: "#8892b0",
                    fontSize: "0.85rem",
                    lineHeight: 1.7,
                    fontFamily: "DM Sans, sans-serif",
                  }}
                >
                  {svc.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* See All button */}
        <div className="text-center">
          <a
            href="/portfolio"
            className="btn-pill btn-coral"
            style={{
              padding: "0.85rem 2.5rem",
              fontSize: "0.95rem",
              fontFamily: "DM Sans, sans-serif",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            See All Projects
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
