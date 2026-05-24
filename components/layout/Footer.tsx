"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = ["Home", "Services", "Portfolio", "About", "Contact"];

const contactItems = [
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .84h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
      </svg>
    ),
    text: "+91 9843464986",
  },
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    text: "vigneshkumar.s2002@gmail.com",
  },
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    text: "Chennai, Tamil Nadu, India",
  },
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    text: "Mon - Sat / 9am - 8pm",
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer
      id="footer"
      style={{
        background: "#0b0d1a",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "0 1.25rem",
      }}
    >
      {/* Main Footer */}
      <div
        style={{ maxWidth: "72rem", margin: "0 auto", paddingTop: "4rem", paddingBottom: "3rem" }}
      >
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10"
        >
          {/* Column 1: Branding */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #ff6b3d, #ff8a5e)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "Playfair Display, serif",
                  fontWeight: 800,
                  fontSize: "15px",
                  color: "#fff",
                }}
              >
                VK
              </div>
              <span
                style={{
                  fontFamily: "Playfair Display, serif",
                  fontWeight: 700,
                  fontSize: "1.35rem",
                  color: "#ff6b3d",
                }}
              >
                Vignesh
              </span>
            </Link>
            <p style={{ color: "#8892b0", fontSize: "0.875rem", lineHeight: 1.7, marginTop: "0.75rem" }}>
              Full-Stack Web Developer specializing in WordPress, Shopify, and modern frontend
              development. Building high-performance digital experiences that drive real business growth.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h4
              style={{
                fontFamily: "Playfair Display, serif",
                fontWeight: 700,
                fontSize: "1rem",
                color: "#fff",
                marginBottom: "1.25rem",
              }}
            >
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link}>
                  <Link
                    href={link === "Portfolio" ? "/portfolio" : `/#${link.toLowerCase()}`}
                    className="flex items-center gap-2 group"
                    style={{ textDecoration: "none" }}
                  >
                    <span style={{ color: "#ff6b3d", fontSize: "0.9rem" }}>›</span>
                    <span
                      style={{
                        color: "#8892b0",
                        fontSize: "0.875rem",
                        fontFamily: "DM Sans, sans-serif",
                        transition: "color 0.2s",
                      }}
                      className="group-hover:text-white"
                    >
                      {link}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4
              style={{
                fontFamily: "Playfair Display, serif",
                fontWeight: 700,
                fontSize: "1rem",
                color: "#fff",
                marginBottom: "1.25rem",
              }}
            >
              Contact
            </h4>
            <ul className="space-y-3">
              {contactItems.map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span style={{ color: "#ff6b3d", flexShrink: 0 }}>{item.icon}</span>
                  <span
                    style={{
                      color: "#8892b0",
                      fontSize: "0.875rem",
                      fontFamily: "DM Sans, sans-serif",
                    }}
                  >
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h4
              style={{
                fontFamily: "Playfair Display, serif",
                fontWeight: 700,
                fontSize: "1rem",
                color: "#fff",
                marginBottom: "0.5rem",
              }}
            >
              Get the latest information
            </h4>
            <p style={{ color: "#8892b0", fontSize: "0.8rem", marginBottom: "1.25rem", lineHeight: 1.6 }}>
              Subscribe for updates, design tips, and project news.
            </p>

            {/* Email input */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                background: "#13152a",
                border: "1px solid #252847",
                borderRadius: "0.625rem",
                overflow: "hidden",
                marginBottom: "1.25rem",
              }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                style={{
                  flex: 1,
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  padding: "0.7rem 0.9rem",
                  color: "#fff",
                  fontSize: "0.85rem",
                  fontFamily: "DM Sans, sans-serif",
                }}
              />
              <button
                style={{
                  padding: "0.7rem 1rem",
                  background: "transparent",
                  border: "none",
                  borderLeft: "1px solid #252847",
                  cursor: "pointer",
                  color: "#ff6b3d",
                  transition: "background 0.2s",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </button>
            </div>

            {/* Socials */}
            <div className="flex gap-3">
              {[
                { label: "LinkedIn", path: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z", href: "https://www.linkedin.com/in/s-vigneshkumar?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
                { label: "Instagram", path: "M7.05 2h9.9C19.3 2 22 4.7 22 7.05v9.9C22 19.3 19.3 22 16.95 22H7.05C4.7 22 2 19.3 2 16.95V7.05C2 4.7 4.7 2 7.05 2zm4.95 4.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zm0 2a3.5 3.5 0 110 7 3.5 3.5 0 010-7zm5.75-2.25a1.25 1.25 0 100 2.5 1.25 1.25 0 000-2.5z", href: "https://www.instagram.com/_v_i_g_n_e_s_h.__?igsh=MTI0NzMydnFrNjNnaQ==" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    border: "1px solid #252847",
                    background: "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    color: "#ff6b3d",
                    transition: "all 0.2s",
                    textDecoration: "none",
                  }}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          padding: "1.25rem 1rem",
        }}
      >
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-3"
          style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 1rem" }}
        >
          <p
            style={{
              color: "#8892b0",
              fontSize: "0.8rem",
              fontFamily: "DM Sans, sans-serif",
              textAlign: "center",
            }}
          >
            Copyright © 2025 Vignesh Kumar. All Rights Reserved.
          </p>
          <p
            style={{
              color: "#8892b0",
              fontSize: "0.8rem",
              fontFamily: "DM Sans, sans-serif",
              textAlign: "center",
            }}
          >
            Terms & Service | Privacy Policy
          </p>
        </div>
      </div>
    </footer>
  );
}
