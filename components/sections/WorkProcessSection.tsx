"use client";

const steps = [
  {
    number: "01",
    title: "Concept",
    description:
      "I analyze business goals, target audience, and requirements to create a clear strategy — building scalable, conversion-driven experiences aligned with the brand's vision.",
    color: "#7864ff",
    miniIcon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
        <line x1="12" y1="2" x2="12" y2="6" />
        <line x1="12" y1="18" x2="12" y2="22" />
        <line x1="4.93" y1="4.93" x2="7.76" y2="7.76" />
        <line x1="16.24" y1="16.24" x2="19.07" y2="19.07" />
        <line x1="2" y1="12" x2="6" y2="12" />
        <line x1="18" y1="12" x2="22" y2="12" />
        <line x1="4.93" y1="19.07" x2="7.76" y2="16.24" />
        <line x1="16.24" y1="7.76" x2="19.07" y2="4.93" />
        <circle cx="12" cy="12" r="3" fill="white" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "UI Implementation & Design",
    description:
      "I transform Figma designs into responsive, pixel-perfect interfaces optimized for all devices — focused on clean UX, accessibility, and seamless digital interactions.",
    color: "#22c55e",
    miniIcon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <path d="M2 2l7.586 7.586" />
        <circle cx="11" cy="11" r="2" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Development",
    description:
      "I build high-performance websites using WordPress, Shopify, and modern frontend tech — focused on speed, SEO, and conversions that drive real business results.",
    color: "#3b82f6",
    miniIcon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
        <path d="M9 10l-2 2 2 2M15 10l2 2-2 2" />
      </svg>
    ),
  },
];

export default function WorkProcessSection() {
  return (
    <section
      id="process"
      style={{
        position: "relative",
        padding: "6rem 1rem",
        overflow: "hidden",
      }}
    >
      {/* Background photo overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "url('https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=1400&h=600&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "brightness(0.12) saturate(0.5)",
          zIndex: 0,
        }}
      />
      {/* Dark overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(11,13,26,0.85)",
          zIndex: 1,
        }}
      />

      <div className="relative z-10 px-4 md:px-8" style={{ maxWidth: "72rem", margin: "0 auto" }}>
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
            <span style={{ color: "#fff" }}>Our Work </span>
            <span style={{ color: "#ff6b3d" }}>Process</span>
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
            A structured process focused on strategy, modern design, and high-performance
            development to deliver scalable digital experiences and real business growth.
          </p>
        </div>

        {/* Staggered steps */}
        <div className="flex flex-col gap-6">
          {steps.map((step, i) => (
            <div
              key={step.number}
              style={{
                display: "flex",
                justifyContent:
                  i === 0 ? "flex-start" : i === 1 ? "center" : "flex-end",
              }}
              className="w-full"
            >
              {/* Pill card */}
              <div
                className="process-card"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1.5rem",
                  background: "rgba(19,21,42,0.85)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "9999px",
                  padding: "1.25rem 2rem 1.25rem 0.5rem",
                  backdropFilter: "blur(12px)",
                  maxWidth: "480px",
                  width: "100%",
                  position: "relative",
                }}
              >
                {/* Badge */}
                <div
                  className="process-badge"
                  style={{
                    flexShrink: 0,
                    width: "80px",
                    height: "80px",
                    borderRadius: "50%",
                    border: `4px solid ${step.color}`,
                    background: "#0b0d1a",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    boxShadow: `0 0 25px ${step.color}40`,
                  }}
                >
                  <span
                    style={{
                      color: step.color,
                      fontSize: "0.55rem",
                      fontWeight: 700,
                      fontFamily: "Playfair Display, serif",
                      letterSpacing: "0.08em",
                      lineHeight: 1,
                    }}
                  >
                    STEP
                  </span>
                  <span
                    style={{
                      color: step.color,
                      fontSize: "1.25rem",
                      fontWeight: 800,
                      fontFamily: "Playfair Display, serif",
                      lineHeight: 1.1,
                    }}
                  >
                    {step.number}
                  </span>

                  {/* Mini icon dot */}
                  <div
                    style={{
                      position: "absolute",
                      top: "-6px",
                      right: "-6px",
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      background: step.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: `0 4px 12px ${step.color}60`,
                    }}
                  >
                    {step.miniIcon}
                  </div>
                </div>

                {/* Text */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h3
                    style={{
                      fontFamily: "Playfair Display, serif",
                      fontWeight: 700,
                      fontSize: "1.05rem",
                      color: "#fff",
                      marginBottom: "0.35rem",
                    }}
                  >
                    {step.title}
                  </h3>
                  <p
                    style={{
                      color: "#8892b0",
                      fontSize: "0.825rem",
                      lineHeight: 1.65,
                      fontFamily: "DM Sans, sans-serif",
                    }}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
