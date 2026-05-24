"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

type Badge = "WordPress" | "Shopify" | "Custom Development";

interface Project {
  id: number;
  title: string;
  description: string;
  badge: Badge;
  image: string;
  year: string;
  category: string;
  url: string;
}

const projects: Project[] = [
  { id: 0,  title: "Moksha Morsel",             description: "Gelato and popsicle shop website with product showcase, shop finder, online order integration, and a brand story section.",              badge: "Custom Development", image: "/images/moksha-morsel.png",      year: "2025", category: "Custom Development", url: "https://mokshamorsel.com/" },
  { id: 1,  title: "The Metaderm",                  description: "Professional dermatology clinic website with service showcase, doctor profiles, and appointment booking system built on WordPress.",    badge: "WordPress",          image: "/images/metaderm.png",           year: "2025", category: "Healthcare",        url: "https://themetaderm.com/" },
  { id: 2,  title: "Blush by Mounika",           description: "Elegant fashion e-commerce store with custom product pages, lookbook sections, and a streamlined checkout experience.",                badge: "WordPress",          image: "/images/blush-by-mounika.png",   year: "2025", category: "E-Commerce",        url: "https://www.blushbymounika.com/" },
  { id: 3,  title: "Anika by Aabi",              description: "Premium Shopify fashion store with custom theme development, curated collection pages, and mobile-first responsive design.",            badge: "Shopify",            image: "/images/anika-by-aabi.png",      year: "2025", category: "E-Commerce",        url: "https://anikabyaabi.com/" },
  { id: 4,  title: "Southern Spices",            description: "Brand website for a South Indian food company featuring product catalog, recipe blog, and distributor inquiry system.",                 badge: "Shopify",            image: "/images/southern-spices.png",    year: "2024", category: "E-Commerce",        url: "https://mysouthernspices.com/" },
  { id: 5,  title: "Heartwork",                  description: "Creative craft and fashion brand website with portfolio showcase, custom product listings, and an artisan story section.",               badge: "Shopify",            image: "/images/heartwork.png",          year: "2024", category: "E-Commerce",        url: "https://heartworkindia.com/" },
  { id: 6,  title: "Bakers",                     description: "Modern bakery brand website with online menu, custom order form, and seasonal product promotions.",                                     badge: "Shopify",            image: "/images/bakers.png",             year: "2024", category: "E-Commerce",        url: "https://bakersspices.in/" },
  { id: 7,  title: "Dev Estates",                description: "Real estate website with property listings, advanced search filters, agent profiles, and lead generation forms.",                       badge: "WordPress",          image: "/images/dev-estates.png",        year: "2024", category: "Real Estate",       url: "https://devestateschennai.com/" },
  { id: 8,  title: "Dev Ventures",               description: "Corporate business website for a multi-division company with service pages, team showcase, and project portfolio.",                     badge: "WordPress",          image: "/images/dev-ventures.png",       year: "2024", category: "Business",          url: "https://devventureschennai.com/" },
  { id: 9,  title: "Soul Stories",               description: "Boutique resort website with immersive gallery, room showcase, amenities section, and integrated booking system.",                      badge: "WordPress",          image: "/images/soul-stories.png",       year: "2024", category: "Hospitality",       url: "https://soulstorries.com/" },
  { id: 10, title: "Mirth Banquet Hall",          description: "Event venue website with hall gallery, package pricing, availability calendar, and inquiry booking form.",                              badge: "WordPress",          image: "/images/mirth-banquet.png",      year: "2024", category: "Events",            url: "https://mirthhalls.com/" },
  { id: 11, title: "Dev Secure Stay",             description: "Co-living and accommodation website with room listings, amenities showcase, and direct inquiry contact system.",                        badge: "WordPress",          image: "/images/dev-secure-stay.png",    year: "2024", category: "Real Estate",       url: "https://devsecurestay.com/" },
  { id: 12, title: "Wisfield International School", description: "School website with academic programs, admissions process, faculty profiles, parent resources, and events calendar.",               badge: "WordPress",          image: "/images/wisfield-school.png",    year: "2024", category: "Education",         url: "https://wisfieldschool.com/" },
  { id: 13, title: "Manjal Couture",             description: "Ethnic wear e-commerce store with saree collections, custom product filtering, and festival sale campaigns.",                          badge: "WordPress",          image: "/images/manjal-creation.png",    year: "2024", category: "E-Commerce",        url: "https://www.manjalcouture.com/" },
  { id: 14, title: "Snug Surprises",               description: "Crystal and gemstone jewelry store with unique product storytelling, collection pages, and spiritual wellness content.",               badge: "WordPress",          image: "/images/shug-crystals.png",      year: "2024", category: "E-Commerce",        url: "https://snugsurprises.com/" },
  { id: 15, title: "TN Enviro",                    description: "Environmental services company website built with WordPress and Elementor, showcasing services, certifications, and project portfolio.",   badge: "WordPress",          image: "/images/tnenviro.png",           year: "2025", category: "Business",          url: "https://tnenviro.com/" },
  { id: 16, title: "Tiger Foods",                  description: "Food products e-commerce store built with WordPress and Elementor, featuring product catalogues, online ordering, and delivery options.",  badge: "WordPress",          image: "/images/tigerfoods.png",         year: "2025", category: "E-Commerce",        url: "https://tigerfoods.shop/" },
  { id: 17, title: "One Unit Studios",             description: "Creative studio website built with WordPress and Elementor, showcasing portfolio, services, and team with a modern visual identity.",      badge: "WordPress",          image: "/images/oneunitstudios.png",     year: "2025", category: "Business",          url: "https://oneunitstudios.com/" },
  { id: 18, title: "Madras Finds",                 description: "Curated lifestyle and fashion e-commerce store on Shopify, featuring unique Chennai-inspired products with a clean, modern storefront.",    badge: "Shopify",            image: "/images/madrasfinds.png",        year: "2025", category: "E-Commerce",        url: "https://madrasfinds.com/" },
];

const badgeColors: Record<Badge, { bg: string; text: string; border: string }> = {
  WordPress: { bg: "#21759B", text: "#ffffff", border: "#21759B" },
  Shopify: { bg: "#5E8E3E", text: "#ffffff", border: "#5E8E3E" },
  "Custom Development": { bg: "#ff6b3d", text: "#ffffff", border: "#ff6b3d" },
};

function ProjectItem({ project, index, onOpen }: { project: Project; index: number; onOpen: (p: Project) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) { setVisible(true); return; }
    const obs = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const colors = badgeColors[project.badge];

  return (
    <div
      ref={ref}
      onClick={() => onOpen(project)}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(40px) scale(0.98)",
        transition: `opacity 0.7s cubic-bezier(0.22,1,0.36,1) ${index * 0.08}s, transform 0.7s cubic-bezier(0.22,1,0.36,1) ${index * 0.08}s`,
        display: "flex",
        flexDirection: "column",
        borderRadius: "1.5rem",
        overflow: "hidden",
        border: "1px solid #252847",
        background: "#13152a",
        cursor: "pointer",
      }}
      className="group"
    >
      {/* Image */}
      <div style={{ position: "relative", overflow: "hidden", flexShrink: 0 }}>
        <Image
          src={project.image}
          alt={project.title}
          width={900}
          height={500}
          style={{ width: "100%", height: "320px", objectFit: "cover", display: "block", transition: "transform 0.6s ease" }}
          className="group-hover:scale-105"
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(11,13,26,0.85) 0%, rgba(11,13,26,0.2) 50%, transparent 100%)" }} />
        <div style={{ position: "absolute", top: "1rem", left: "1rem", background: colors.bg, border: `1px solid ${colors.border}`, borderRadius: "9999px", padding: "0.35rem 0.9rem", backdropFilter: "blur(8px)" }}>
          <span style={{ color: colors.text, fontSize: "0.75rem", fontWeight: 700, fontFamily: "DM Sans, sans-serif", letterSpacing: "0.04em" }}>{project.badge}</span>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "1.5rem" }}>
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 style={{ fontFamily: "Playfair Display, serif", fontWeight: 700, fontSize: "1.1rem", color: "#fff", lineHeight: 1.3 }}>{project.title}</h3>
          <span style={{ flexShrink: 0, background: "rgba(255,107,61,0.1)", border: "1px solid rgba(255,107,61,0.25)", borderRadius: "9999px", padding: "0.2rem 0.7rem", color: "#ff9a6c", fontSize: "0.7rem", fontFamily: "DM Sans, sans-serif", whiteSpace: "nowrap" }}>{project.category}</span>
        </div>
        <p style={{ color: "#8892b0", fontSize: "0.875rem", lineHeight: 1.7, fontFamily: "DM Sans, sans-serif", marginBottom: "1.25rem" }}>{project.description}</p>
        <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#ff6b3d", fontSize: "0.875rem", fontWeight: 600, fontFamily: "DM Sans, sans-serif" }}>
          View Details
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" /></svg>
        </span>
      </div>
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const colors = badgeColors[project.badge];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem", backdropFilter: "blur(4px)" }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ background: "#13152a", border: "1px solid #252847", borderRadius: "1.5rem", overflow: "hidden", width: "100%", maxWidth: "720px", maxHeight: "90vh", overflowY: "auto", position: "relative", boxShadow: "0 30px 80px rgba(0,0,0,0.6)" }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          style={{ position: "absolute", top: "1rem", right: "1rem", zIndex: 10, width: "36px", height: "36px", borderRadius: "50%", background: "rgba(11,13,26,0.8)", border: "1px solid #252847", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
        </button>

        {/* Image */}
        <div style={{ position: "relative", width: "100%", height: "320px", overflow: "hidden", flexShrink: 0 }}>
          <Image src={project.image} alt={project.title} fill style={{ objectFit: "cover", objectPosition: "top" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(19,21,42,0.9) 0%, transparent 60%)" }} />
          <div style={{ position: "absolute", bottom: "1.25rem", left: "1.5rem" }}>
            <div style={{ background: colors.bg, borderRadius: "9999px", padding: "0.3rem 0.9rem", display: "inline-block", marginBottom: "0.5rem" }}>
              <span style={{ color: colors.text, fontSize: "0.75rem", fontWeight: 700, fontFamily: "DM Sans, sans-serif" }}>{project.badge}</span>
            </div>
            <h2 style={{ fontFamily: "Playfair Display, serif", fontWeight: 800, fontSize: "1.6rem", color: "#fff", lineHeight: 1.2 }}>{project.title}</h2>
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: "1.75rem" }}>
          {/* Meta row */}
          <div className="flex flex-wrap gap-3" style={{ marginBottom: "1.25rem" }}>
            <span style={{ background: "rgba(255,107,61,0.1)", border: "1px solid rgba(255,107,61,0.25)", borderRadius: "9999px", padding: "0.3rem 0.9rem", color: "#ff9a6c", fontSize: "0.8rem", fontFamily: "DM Sans, sans-serif" }}>{project.category}</span>
            <span style={{ background: "rgba(255,255,255,0.05)", border: "1px solid #252847", borderRadius: "9999px", padding: "0.3rem 0.9rem", color: "#8892b0", fontSize: "0.8rem", fontFamily: "DM Sans, sans-serif" }}>{project.year}</span>
          </div>

          {/* Description */}
          <p style={{ color: "#8892b0", fontSize: "0.95rem", lineHeight: 1.8, fontFamily: "DM Sans, sans-serif", marginBottom: "2rem" }}>{project.description}</p>

          {/* View Project button */}
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill btn-coral"
            style={{ padding: "0.85rem 2rem", fontSize: "0.95rem", fontFamily: "DM Sans, sans-serif", textDecoration: "none", display: "inline-flex", boxShadow: "0 8px 25px rgba(255,107,61,0.35)" }}
          >
            View Project
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" /></svg>
          </a>
        </div>
      </div>
    </div>
  );
}

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const filters = ["All", "WordPress", "Shopify", "E-Commerce", "Custom Development"];

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter || p.badge === activeFilter);

  return (
    <>
      <Header />
      <main style={{ background: "#0b0d1a", minHeight: "100vh" }}>
        {/* Hero banner */}
        <div
          style={{
            background:
              "radial-gradient(ellipse at 30% 50%, rgba(99,78,255,0.12) 0%, transparent 55%), radial-gradient(ellipse at 80% 30%, rgba(255,107,61,0.08) 0%, transparent 45%), linear-gradient(135deg, #0b0d1a 0%, #0e1028 60%, #0b0d1a 100%)",
            paddingTop: "8rem",
            paddingBottom: "4rem",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Decorative blobs */}
          <div
            style={{
              position: "absolute",
              top: "20%",
              left: "5%",
              width: "250px",
              height: "250px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(255,107,61,0.1), transparent 70%)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: "30%",
              right: "8%",
              width: "200px",
              height: "200px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(120,100,255,0.09), transparent 70%)",
              pointerEvents: "none",
            }}
          />

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(30,33,60,0.85)",
              border: "1px solid rgba(255,107,61,0.25)",
              borderRadius: "9999px",
              padding: "0.4rem 1rem",
              marginBottom: "1.25rem",
            }}
          >
            <span style={{ color: "#ff9a6c", fontSize: "0.8rem", fontWeight: 600, fontFamily: "DM Sans, sans-serif" }}>
              My Work
            </span>
          </div>

          <h1
            style={{
              fontFamily: "Playfair Display, serif",
              fontWeight: 800,
              fontSize: "clamp(2.5rem, 6vw, 4rem)",
              marginBottom: "1rem",
              lineHeight: 1.1,
            }}
          >
            <span style={{ color: "#fff" }}>Selected </span>
            <span style={{ color: "#ff6b3d" }}>Portfolio</span>
          </h1>
          <p
            style={{
              color: "#8892b0",
              fontSize: "1rem",
              maxWidth: "520px",
              margin: "0 auto 2rem",
              lineHeight: 1.75,
              fontFamily: "DM Sans, sans-serif",
            }}
          >
            A curated showcase of UI/UX, web design, and development projects — crafted with
            precision, purpose, and passion.
          </p>

          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              color: "#8892b0",
              textDecoration: "none",
              fontSize: "0.875rem",
              fontFamily: "DM Sans, sans-serif",
              transition: "color 0.2s",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            Home
            <span>/</span>
            <span style={{ color: "#ff6b3d" }}>Portfolio</span>
          </Link>
        </div>

        {/* Filter tabs */}
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "3rem 1.5rem 0",
          }}
        >
          <div
            style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.75rem", marginBottom: "3rem" }}
          >
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                style={{
                  borderRadius: "9999px",
                  padding: "0.5rem 1.25rem",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  fontFamily: "DM Sans, sans-serif",
                  cursor: "pointer",
                  border: "1px solid",
                  transition: "all 0.2s ease",
                  background: activeFilter === f ? "#ff6b3d" : "transparent",
                  borderColor: activeFilter === f ? "#ff6b3d" : "#252847",
                  color: activeFilter === f ? "#fff" : "#8892b0",
                  boxShadow: activeFilter === f ? "0 4px 15px rgba(255,107,61,0.3)" : "none",
                }}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Projects grid */}
          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            style={{ paddingBottom: "6rem" }}
          >
            {filtered.map((project, i) => (
              <ProjectItem key={project.id} project={project} index={i} onOpen={setSelectedProject} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p style={{ color: "#8892b0", fontFamily: "DM Sans, sans-serif" }}>
                No projects found for this category.
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </>
  );
}
