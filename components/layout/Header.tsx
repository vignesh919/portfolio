"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 px-4 py-3 transition-all duration-300"
      style={{ paddingTop: scrolled ? "0.5rem" : "0.75rem" }}
    >
      <nav
        style={{
          maxWidth: "72rem",
          margin: "0 auto",
          background: "rgba(255,255,255,0.97)",
          borderRadius: "9999px",
          padding: "0.5rem 1.5rem",
          boxShadow: "0 8px 32px rgba(0,0,0,0.25), 0 2px 8px rgba(0,0,0,0.1)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transition: "all 0.3s ease",
        }}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 flex-shrink-0">
          <div
            style={{
              width: "38px",
              height: "38px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #ff6b3d, #ff8a5e)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "Playfair Display, serif",
              fontWeight: 800,
              fontSize: "14px",
              color: "#fff",
              flexShrink: 0,
            }}
          >
            VK
          </div>
          <span
            style={{
              fontFamily: "Playfair Display, serif",
              fontWeight: 700,
              fontSize: "1.2rem",
              color: "#ff6b3d",
            }}
          >
            Vignesh
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                style={{
                  padding: "0.4rem 0.9rem",
                  borderRadius: "9999px",
                  fontSize: "0.875rem",
                  fontWeight: isActive ? 600 : 500,
                  fontFamily: "DM Sans, sans-serif",
                  color: isActive ? "#ff6b3d" : "#1a1a2e",
                  transition: "all 0.2s ease",
                  textDecoration: "none",
                  background: isActive ? "rgba(255,107,61,0.08)" : "transparent",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "#ff6b3d";
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,107,61,0.08)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = isActive ? "#ff6b3d" : "#1a1a2e";
                  (e.currentTarget as HTMLElement).style.background = isActive ? "rgba(255,107,61,0.08)" : "transparent";
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/#contact"
            className="btn-pill btn-coral"
            style={{
              padding: "0.5rem 1.25rem",
              fontSize: "0.875rem",
              fontFamily: "DM Sans, sans-serif",
              textDecoration: "none",
            }}
          >
            Let&apos;s Talk
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            style={{
              display: "block",
              width: "22px",
              height: "2px",
              background: "#1a1a2e",
              borderRadius: "2px",
              transition: "all 0.3s",
              transform: menuOpen ? "rotate(45deg) translate(3px, 3px)" : "none",
            }}
          />
          <span
            style={{
              display: "block",
              width: "22px",
              height: "2px",
              background: "#1a1a2e",
              borderRadius: "2px",
              transition: "all 0.3s",
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            style={{
              display: "block",
              width: "22px",
              height: "2px",
              background: "#1a1a2e",
              borderRadius: "2px",
              transition: "all 0.3s",
              transform: menuOpen ? "rotate(-45deg) translate(3px, -3px)" : "none",
            }}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            maxWidth: "calc(100% - 2rem)",
            margin: "0.5rem auto 0",
            background: "rgba(255,255,255,0.97)",
            borderRadius: "1.5rem",
            padding: "1.25rem",
            boxShadow: "0 12px 40px rgba(0,0,0,0.3)",
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: "block",
                padding: "0.7rem 1rem",
                borderRadius: "0.75rem",
                fontSize: "0.95rem",
                fontWeight: 500,
                fontFamily: "DM Sans, sans-serif",
                color: "#1a1a2e",
                textDecoration: "none",
                transition: "background 0.2s",
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            onClick={() => setMenuOpen(false)}
            className="btn-pill btn-coral"
            style={{
              display: "flex",
              justifyContent: "center",
              marginTop: "0.75rem",
              padding: "0.65rem 1.25rem",
              fontSize: "0.9rem",
              fontFamily: "DM Sans, sans-serif",
              textDecoration: "none",
            }}
          >
            Let&apos;s Talk
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </Link>
        </div>
      )}
    </header>
  );
}
