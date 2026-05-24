"use client";

import Image from "next/image";

const skills = [
  {
    name: "WordPress",
    icon: <Image src="/images/wordpress-logo.png" alt="WordPress" width={44} height={44} style={{ objectFit: "contain", borderRadius: "8px" }} />,
  },
  {
    name: "Shopify",
    icon: <Image src="/images/shopify-logo.png" alt="Shopify" width={60} height={60} style={{ objectFit: "contain", borderRadius: "8px" }} />,
  },
  {
    name: "Framer",
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <rect width="44" height="44" rx="10" fill="#0055FF"/>
        <path d="M12 10H32V22H22L32 34H22V44L12 33.9V22H22L12 10Z" fill="white" transform="translate(0, -2) scale(1)"/>
        <polygon points="12,8 32,8 32,20 22,20" fill="white"/>
        <polygon points="12,20 22,20 32,32 22,32" fill="rgba(255,255,255,0.75)"/>
        <polygon points="12,32 22,32 22,44" fill="rgba(255,255,255,0.5)"/>
      </svg>
    ),
  },
  {
    name: "Shopify Liquid",
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <rect width="44" height="44" rx="10" fill="#5E8E3E"/>
        <text x="5" y="28" fontFamily="monospace" fontWeight="bold" fontSize="16" fill="white">{"{ }"}</text>
        <path d="M14 30 Q22 36 30 30" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: "WooCommerce",
    icon: <Image src="/images/woocommerce-logo.png" alt="WooCommerce" width={44} height={44} style={{ objectFit: "contain", borderRadius: "8px" }} />,
  },
  {
    name: "Elementor",
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <rect width="44" height="44" rx="22" fill="#92003B"/>
        <rect x="14" y="12" width="5" height="20" rx="2" fill="white"/>
        <rect x="22" y="12" width="8" height="5" rx="2" fill="white"/>
        <rect x="22" y="19.5" width="8" height="5" rx="2" fill="white"/>
        <rect x="22" y="27" width="8" height="5" rx="2" fill="white"/>
      </svg>
    ),
  },
  {
    name: "Bricks Builder",
    icon: <Image src="/images/bricks-logo.png" alt="Bricks Builder" width={44} height={44} style={{ objectFit: "contain", borderRadius: "8px" }} />,
  },
  {
    name: "React",
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <rect width="44" height="44" rx="10" fill="#20232A"/>
        <ellipse cx="22" cy="22" rx="13" ry="5" stroke="#61DAFB" strokeWidth="2" fill="none" transform="rotate(0 22 22)"/>
        <ellipse cx="22" cy="22" rx="13" ry="5" stroke="#61DAFB" strokeWidth="2" fill="none" transform="rotate(60 22 22)"/>
        <ellipse cx="22" cy="22" rx="13" ry="5" stroke="#61DAFB" strokeWidth="2" fill="none" transform="rotate(120 22 22)"/>
        <circle cx="22" cy="22" r="2.5" fill="#61DAFB"/>
      </svg>
    ),
  },
  {
    name: "TypeScript",
    icon: <Image src="/images/typescript-logo.jpeg" alt="TypeScript" width={44} height={44} style={{ objectFit: "contain", borderRadius: "8px" }} />,
  },
  {
    name: "ACF",
    icon: <Image src="/images/acf-logo.png" alt="ACF" width={44} height={44} style={{ objectFit: "contain", borderRadius: "8px" }} />,
  },
  {
    name: "REST API",
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <rect width="44" height="44" rx="10" fill="#1E293B"/>
        <rect x="7" y="15" width="30" height="7" rx="3" fill="#38BDF8" opacity="0.9"/>
        <rect x="7" y="25" width="20" height="5" rx="2.5" fill="#38BDF8" opacity="0.5"/>
        <circle cx="35" cy="27.5" r="3.5" fill="#38BDF8" opacity="0.7"/>
        <path d="M14 18.5H30" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M14 22H24" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.6"/>
      </svg>
    ),
  },
  {
    name: "GSAP",
    icon: <Image src="/images/gsap-logo.avif" alt="GSAP" width={60} height={60} style={{ objectFit: "contain", borderRadius: "8px" }} />,
  },
  {
    name: "Custom PHP",
    icon: <Image src="/images/php-logo.png" alt="PHP" width={44} height={44} style={{ objectFit: "contain", borderRadius: "8px" }} />,
  },
  {
    name: "Integrations",
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <rect width="44" height="44" rx="10" fill="#334155"/>
        <circle cx="13" cy="22" r="5" fill="#94A3B8" stroke="#CBD5E1" strokeWidth="1.5"/>
        <circle cx="31" cy="22" r="5" fill="#94A3B8" stroke="#CBD5E1" strokeWidth="1.5"/>
        <path d="M18 22H26" stroke="#FF6B3D" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M23 19L26 22L23 25" stroke="#FF6B3D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="13" cy="22" r="2" fill="#FF6B3D"/>
        <circle cx="31" cy="22" r="2" fill="#FF6B3D"/>
      </svg>
    ),
  },
  {
    name: "Figma",
    icon: (
      <svg width="44" height="44" viewBox="0 0 38 57" fill="none">
        <rect x="0" y="0" width="19" height="19" rx="9.5" fill="#FF7262"/>
        <rect x="19" y="0" width="19" height="19" rx="9.5" fill="#F24E1E"/>
        <rect x="0" y="19" width="19" height="19" rx="9.5" fill="#FF7262"/>
        <circle cx="28.5" cy="28.5" r="9.5" fill="#1ABCFE"/>
        <rect x="0" y="38" width="19" height="19" rx="9.5" fill="#0ACF83"/>
      </svg>
    ),
  },
];

function SkillCard({ skill }: { skill: (typeof skills)[0] }) {
  return (
    <div
      className="skill-card"
      style={{
        background: "#13152a",
        border: "1px solid #252847",
        borderRadius: "1rem",
        padding: "1.75rem 1rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "0.875rem",
        cursor: "default",
      }}
    >
      <div style={{ flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {skill.icon}
      </div>
      <p
        style={{
          fontFamily: "DM Sans, sans-serif",
          fontWeight: 600,
          fontSize: "0.85rem",
          color: "#fff",
          textAlign: "center",
          lineHeight: 1.3,
        }}
      >
        {skill.name}
      </p>
    </div>
  );
}

export default function WorkSkillsSection() {
  return (
    <section
      id="skills"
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
            <span style={{ color: "#fff" }}>My Work </span>
            <span style={{ color: "#ff6b3d" }}>Skills</span>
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
            For those who know what they&apos;re looking for..
          </p>
        </div>

        {/* Grid: 5 cols desktop, 3 tablet, 2 mobile */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5"
        >
          {skills.map((skill) => (
            <SkillCard key={skill.name} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
}
