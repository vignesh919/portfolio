"use client";

import { useState } from "react";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [fileName, setFileName] = useState("No file chosen.");

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "rgba(19,21,42,0.9)",
    border: "1px solid #252847",
    outline: "none",
    color: "#fff",
    fontSize: "0.9rem",
    fontFamily: "DM Sans, sans-serif",
    transition: "border-color 0.2s",
  };

  return (
    <section
      id="contact"
      style={{ position: "relative", padding: "6rem 1rem", overflow: "hidden" }}
    >
      {/* Background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "url('https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=1400&h=700&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "brightness(0.1) saturate(0.4)",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(11,13,26,0.88)",
          zIndex: 1,
        }}
      />

      <div className="relative z-10 px-4 md:px-8" style={{ maxWidth: "56rem", margin: "0 auto" }}>
        {/* Header row */}
        <div
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
          style={{ marginBottom: "4rem" }}
        >
          <h2
            style={{
              fontFamily: "Playfair Display, serif",
              fontWeight: 800,
              fontSize: "clamp(1.75rem, 4vw, 2.4rem)",
              color: "#fff",
              lineHeight: 1.2,
              maxWidth: "520px",
            }}
          >
            Let&apos;s make your brand brilliant!
          </h2>
        </div>

        {/* Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const subject = encodeURIComponent(`Website Enquiry from ${name}`);
            const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
            window.location.href = `mailto:vigneshkumar.s2002@gmail.com?subject=${subject}&body=${body}`;
          }}
          style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
        >
          {/* Name */}
          <input
            type="text"
            placeholder="What's your name?"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              ...inputStyle,
              padding: "1rem 1.5rem",
              borderRadius: "9999px",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#ff6b3d")}
            onBlur={(e) => (e.target.style.borderColor = "#252847")}
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              ...inputStyle,
              padding: "1rem 1.5rem",
              borderRadius: "9999px",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#ff6b3d")}
            onBlur={(e) => (e.target.style.borderColor = "#252847")}
          />

          {/* Message */}
          <textarea
            placeholder="Tell me about your project"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={6}
            style={{
              ...inputStyle,
              padding: "1rem 1.5rem",
              borderRadius: "1rem",
              resize: "vertical",
              minHeight: "150px",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#ff6b3d")}
            onBlur={(e) => (e.target.style.borderColor = "#252847")}
          />

          {/* Action row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-2">
            {/* Submit */}
            <button
              type="submit"
              className="btn-pill btn-coral"
              style={{
                padding: "0.85rem 2rem",
                fontSize: "0.95rem",
                fontFamily: "DM Sans, sans-serif",
                border: "none",
                boxShadow: "0 8px 25px rgba(255,107,61,0.35)",
                cursor: "pointer",
              }}
            >
              Get a Quote
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </button>

            {/* File upload */}
            <div className="flex items-center gap-3">
              <label
                htmlFor="file-upload"
                style={{
                  background: "#13152a",
                  border: "1px solid #252847",
                  borderRadius: "9999px",
                  padding: "0.6rem 1.25rem",
                  color: "#ff6b3d",
                  fontSize: "0.85rem",
                  fontFamily: "DM Sans, sans-serif",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  fontWeight: 500,
                  transition: "border-color 0.2s",
                }}
              >
                Choose a file
              </label>
              <input
                id="file-upload"
                type="file"
                style={{ display: "none" }}
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  setFileName(f ? f.name : "No file chosen.");
                }}
              />
              <span
                style={{
                  color: "#fff",
                  fontSize: "0.85rem",
                  fontFamily: "DM Sans, sans-serif",
                  maxWidth: "160px",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {fileName}
              </span>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
