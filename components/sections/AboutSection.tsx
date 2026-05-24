"use client";

import Image from "next/image";

const ArrowUpRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

export default function AboutSection() {
  return (
    <section
      id="about"
      style={{
        background: "#0b0d1a",
        padding: "6rem 1rem",
      }}
    >
      <div className="px-5 md:px-8" style={{ maxWidth: "72rem", margin: "0 auto" }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT: Portrait */}
          <div className="flex justify-center lg:justify-start">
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

              {/* Coral top-left blob */}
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

              {/* Yellow bottom-right blob */}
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

          {/* RIGHT: Text */}
          <div>
            {/* Badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                background: "rgba(30,33,60,0.8)",
                border: "1px solid #252847",
                borderRadius: "9999px",
                padding: "0.35rem 1rem",
                marginBottom: "1.25rem",
              }}
            >
              <span
                style={{
                  color: "#fff",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  fontFamily: "DM Sans, sans-serif",
                  letterSpacing: "0.06em",
                }}
              >
                About Me
              </span>
            </div>

            {/* Headline */}
            <h2
              style={{
                fontFamily: "Playfair Display, serif",
                fontWeight: 800,
                fontSize: "clamp(1.75rem, 3.5vw, 2.4rem)",
                color: "#fff",
                lineHeight: 1.25,
                marginBottom: "1rem",
              }}
            >
              Building Scalable &amp; High-Performing Web Experiences
            </h2>

            {/* Paragraph */}
            <p
              style={{
                color: "#8892b0",
                fontSize: "0.95rem",
                lineHeight: 1.75,
                marginBottom: "1.75rem",
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              I&apos;m Vignesh Kumar, a Full-Stack Web Developer specializing in Shopify, WordPress,
              and modern frontend development. Over the last 3+ years, I&apos;ve worked on e-commerce
              stores, business websites, landing pages, and custom web solutions focused on
              performance, scalability, and user experience. From Shopify Liquid customization to
              custom WordPress development and API integrations, I build websites that not only look
              modern but also drive measurable business results.
            </p>

            {/* Contact panel */}
            <div
              style={{
                background: "#13152a",
                border: "1px solid #252847",
                borderRadius: "1rem",
                padding: "1.25rem 1.5rem",
                marginBottom: "1.75rem",
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8" style={{ rowGap: "1.25rem" }}>
                {[
                  { label: "Name:", value: "vigneshkumar", href: null },
                  { label: "Phone:", value: "+91 9843464986", href: null },
                  { label: "Email:", value: "vigneshkumar.s2002@gmail.com", href: null },
                  { label: "LinkedIn:", value: "vignesh", href: "https://www.linkedin.com/in/s-vigneshkumar?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
                ].map((item) => (
                  <div key={item.label} className="flex gap-2 items-center">
                    <span
                      style={{
                        color: "#ff6b3d",
                        fontSize: "0.875rem",
                        fontWeight: 600,
                        fontFamily: "DM Sans, sans-serif",
                        flexShrink: 0,
                      }}
                    >
                      {item.label}
                    </span>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          color: "#ff6b3d",
                          fontSize: "0.875rem",
                          fontFamily: "DM Sans, sans-serif",
                          textDecoration: "underline",
                          textUnderlineOffset: "3px",
                        }}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span
                        style={{
                          color: "#fff",
                          fontSize: "0.875rem",
                          fontFamily: "DM Sans, sans-serif",
                        }}
                      >
                        {item.value}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href="tel:+919843464986"
                className="btn-pill btn-coral"
                style={{
                  padding: "0.75rem 1.75rem",
                  fontSize: "0.9rem",
                  fontFamily: "DM Sans, sans-serif",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                Contact me
                <ArrowUpRight />
              </a>
              <a
                href="#"
                className="btn-pill btn-dark"
                style={{
                  padding: "0.75rem 1.75rem",
                  fontSize: "0.9rem",
                  fontFamily: "DM Sans, sans-serif",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                Download my resume
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="8 17 12 21 16 17" />
                  <line x1="12" y1="12" x2="12" y2="21" />
                  <path d="M20.88 18.09A5 5 0 0018 9h-1.26A8 8 0 103 16.29" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
