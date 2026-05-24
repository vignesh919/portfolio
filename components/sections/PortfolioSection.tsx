"use client";

import Image from "next/image";
import Link from "next/link";

export default function PortfolioSection() {
  return (
    <section
      id="portfolio"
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
            <span style={{ color: "#fff" }}>Look at My </span>
            <span style={{ color: "#ff6b3d" }}>Projects</span>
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
            Explore our collection of projects
          </p>
        </div>

        {/* 3-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" style={{ marginBottom: "4rem" }}>
          {[
            { src: "/images/moksha-morsel.png", alt: "Moksha Morsel — Gelato Shop Website", label: "Moksha Morsel" },
            { src: "/images/anika-by-aabi.png", alt: "Anika by Aabi — Shopify Fashion Store", label: "Anika by Aabi" },
            { src: "/images/bakers.png", alt: "Bakers — Food Brand Website", label: "Bakers" },
            { src: "/images/soul-stories.png", alt: "Soul Stories — Resort Website", label: "Soul Stories" },
            { src: "/images/manjal-creation.png", alt: "Manjal Creation — Ethnic Wear", label: "Manjal Creation" },
            { src: "/images/metaderm.png", alt: "Metaderm — Dermatology Website", label: "Metaderm" },
          ].map((project) => (
            <div
              key={project.label}
              style={{
                borderRadius: "1.25rem",
                overflow: "hidden",
                position: "relative",
                cursor: "pointer",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                background: "#13152a",
                border: "1px solid #252847",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 20px 60px rgba(255,107,61,0.2)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "none";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              <Image
                src={project.src}
                alt={project.alt}
                width={600}
                height={360}
                style={{
                  width: "100%",
                  height: "240px",
                  objectFit: "cover",
                  objectPosition: "top",
                  display: "block",
                }}
              />
              {/* Label overlay at bottom */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: "1rem 1.25rem",
                  background: "linear-gradient(to top, rgba(11,13,26,0.9), transparent)",
                }}
              >
                <p style={{
                  color: "#fff",
                  fontFamily: "Playfair Display, serif",
                  fontWeight: 700,
                  fontSize: "1rem",
                }}>
                  {project.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* See All button */}
        <div className="text-center">
          <Link
            href="/portfolio"
            className="btn-pill btn-coral"
            style={{
              padding: "0.85rem 2.5rem",
              fontSize: "0.95rem",
              fontFamily: "DM Sans, sans-serif",
              textDecoration: "none",
              display: "inline-flex",
              boxShadow: "0 8px 25px rgba(255,107,61,0.3)",
            }}
          >
            See All
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
