"use client";

const logos = [
  {
    name: "WordPress",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
        <circle cx="12" cy="12" r="10" fill="none" stroke="white" strokeWidth="2" />
        <path d="M2 12h2m16 0h2M12 2v2m0 16v2" stroke="white" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="4" fill="white" />
        <path d="M12 8 Q14 10 14 12 Q14 14 12 16 Q10 14 10 12 Q10 10 12 8Z" fill="#0d0f20" />
      </svg>
    ),
  },
  {
    name: "Shopify",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
        <path d="M15.5 4.5c-.1-.6-.6-1-1.2-1-.5 0-1 .1-1.4.2-.3-.8-.8-1.5-1.9-1.5-.1 0-.2 0-.4.1C10.2 2 9.8 1.5 9.2 1.5c-2.4 0-3.5 3-3.9 4.5l-2.6.8C2.3 7 2 7.4 2 7.8L1 19.3c0 .4.3.7.7.7l12.5-2.1L15.5 4.5zm-3.8-.2c-.5.1-.9.1-1.4.2.3-.9.8-1.4 1.2-1.6.2.3.3.8.2 1.4z" />
      </svg>
    ),
  },
  {
    name: "Framer",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
        <path d="M5 3h14v8H5zM5 11h7l7 8H5z" />
        <path d="M5 19h7v-8" fill="none" stroke="white" strokeWidth="0.5" />
      </svg>
    ),
  },
  {
    name: "WooCommerce",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
        <path d="M2 4a2 2 0 012-2h16a2 2 0 012 2v10a2 2 0 01-2 2H7l-5 4V4z" fill="none" stroke="white" strokeWidth="2" />
        <circle cx="8" cy="10" r="1.5" fill="white" />
        <circle cx="12" cy="10" r="1.5" fill="white" />
        <circle cx="16" cy="10" r="1.5" fill="white" />
      </svg>
    ),
  },
  {
    name: "Custom Development",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="15" y1="4" x2="9" y2="20" />
      </svg>
    ),
  },
];

const allLogos = [...logos, ...logos];

export default function LogoCarousel() {
  return (
    <section
      style={{
        background: "#0d0f20",
        borderTop: "1px solid rgba(255,255,255,0.07)",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        padding: "3.5rem 0",
        overflow: "hidden",
      }}
    >
      {/* Label */}
      <p
        style={{
          textAlign: "center",
          color: "#ffffff",
          fontSize: "0.78rem",
          fontFamily: "DM Sans, sans-serif",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          marginBottom: "2rem",
        }}
      >
        Technologies & Platforms I Specialize In
      </p>

      {/* Fade masks */}
      <div style={{ position: "relative" }}>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: "120px",
            background: "linear-gradient(to right, #0d0f20, transparent)",
            zIndex: 2,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            bottom: 0,
            width: "120px",
            background: "linear-gradient(to left, #0d0f20, transparent)",
            zIndex: 2,
            pointerEvents: "none",
          }}
        />

        <div
          style={{ display: "flex", width: "max-content" }}
          className="animate-marquee"
        >
          {allLogos.map((logo, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "0 4rem",
                opacity: 0.5,
                transition: "opacity 0.3s",
                cursor: "default",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.5")}
            >
              <span style={{ color: "#fff", flexShrink: 0 }}>{logo.icon}</span>
              <span
                style={{
                  color: "#ffffff",
                  fontFamily: "Playfair Display, serif",
                  fontWeight: 700,
                  fontSize: "1rem",
                  letterSpacing: "0.12em",
                }}
              >
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
