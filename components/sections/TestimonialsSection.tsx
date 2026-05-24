"use client";

const testimonials = [
  {
    name: "Sneha Iyer",
    title: "Marketing Consultant",
    avatar: "/images/sneha-iyer.png",
    text: "The project was handled professionally with clear communication and timely delivery. Our website now performs significantly better and feels much more premium.",
  },
  {
    name: "Daniel Joseph",
    title: "Business Owner",
    avatar: "/images/daniel-joseph.png",
    text: "From UI implementation to custom development, everything was executed smoothly. The website not only looks great but also delivers a much better user experience.",
  },
  {
    name: "Priya Raman",
    title: "E-commerce Brand Owner",
    avatar: "/images/priya-raman.png",
    text: "Our Shopify store was completely transformed with better speed, cleaner design, and improved user experience. The development quality and communication throughout the project were excellent.",
  },
];

function StarRating() {
  return (
    <div className="flex gap-1 mb-4">
      {Array(5)
        .fill(0)
        .map((_, i) => (
          <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#ff6b3d">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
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
            <span style={{ color: "#fff" }}>What My </span>
            <span style={{ color: "#ff6b3d" }}>Clients</span>
            <span style={{ color: "#fff" }}> Say</span>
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
            Real feedback from clients who trusted me to build and transform their digital presence.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              style={{
                background: "#13152a",
                border: "1px solid #252847",
                borderRadius: "1.25rem",
                padding: "1.75rem",
                transition: "transform 0.3s, box-shadow 0.3s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 16px 50px rgba(255,107,61,0.12)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "none";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              {/* Top row */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <StarRating />
                  <div className="flex items-center gap-3">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      width={48}
                      height={48}
                      style={{ borderRadius: "50%", border: "2px solid #252847", flexShrink: 0 }}
                    />
                    <div>
                      <p
                        style={{
                          fontFamily: "Playfair Display, serif",
                          fontWeight: 700,
                          fontSize: "0.95rem",
                          color: "#fff",
                          lineHeight: 1.2,
                        }}
                      >
                        {t.name}
                      </p>
                      <p
                        style={{
                          color: "#8892b0",
                          fontSize: "0.8rem",
                          fontFamily: "DM Sans, sans-serif",
                        }}
                      >
                        {t.title}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Quote icon */}
                <span
                  style={{
                    fontSize: "2.5rem",
                    color: "#ff6b3d",
                    lineHeight: 1,
                    fontFamily: "serif",
                    flexShrink: 0,
                    marginTop: "-4px",
                  }}
                >
                  &ldquo;
                </span>
              </div>

              {/* Testimonial text */}
              <p
                style={{
                  color: "#8892b0",
                  fontSize: "0.875rem",
                  lineHeight: 1.75,
                  fontFamily: "DM Sans, sans-serif",
                }}
              >
                {t.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
