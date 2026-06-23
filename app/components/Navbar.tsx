"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef, useCallback } from "react";
import { PRICING_FROM } from "@/lib/pricing";

/* ============================================================
   NAV DATA
============================================================ */

interface Child {
  label: string;
  href: string;
  tag?: string;
  desc?: string;
  icon?: React.ReactNode;
}
interface NavItem {
  label: string;
  href: string;
  children?: Child[];
}

const SERVICES_ICON = (path: string) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d={path} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/#services",
    children: [
      {
        label: "Embroidery Digitizing",
        href: "/embroidery-digitizing",
        tag: PRICING_FROM.embroideryTag,
        desc: "DST · PES · EXP · JEF · VP3",
        icon: SERVICES_ICON("M12 2a9 9 0 110 18A9 9 0 0112 2zm0 0v18M2 12h20M4.22 4.22l15.56 15.56M19.78 4.22L4.22 19.78"),
      },
      {
        label: "Vector Art Conversion",
        href: "/vector-art",
        tag: PRICING_FROM.vectorTag,
        desc: "AI · EPS · SVG · PDF formats",
        icon: SERVICES_ICON("M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"),
      },
      {
        label: "Custom Patches",
        href: "/patches",
        tag: PRICING_FROM.patchesTag,
        desc: "Iron-on · Sew-on · Velcro · PVC",
        icon: SERVICES_ICON("M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"),
      },
    ],
  },
  {
    label: "Portfolio",
    href: "/embroidery-digitizing",
    children: [
      {
        label: "Embroidery Portfolio",
        href: "/embroidery-digitizing",
        desc: "See our stitch work in detail",
        icon: SERVICES_ICON("M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"),
      },
      {
        label: "Vector Art Portfolio",
        href: "/vector-art",
        desc: "Clean, scalable artwork gallery",
        icon: SERVICES_ICON("M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z"),
      },
      {
        label: "Patches Portfolio",
        href: "/patches",
        desc: "Custom patch design gallery",
        icon: SERVICES_ICON("M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"),
      },
    ],
  },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blogs" },
  { label: "Contact", href: "/contact-us" },
];

/* ============================================================
   MAIN COMPONENT
============================================================ */

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn, { passive: true });
    fn();
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  useEffect(() => {
    const fn = () => { if (window.innerWidth >= 1024) setMobileOpen(false); };
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);

  const openMenu = useCallback((label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveMenu(label);
  }, []);

  const closeMenu = useCallback(() => {
    closeTimer.current = setTimeout(() => setActiveMenu(null), 140);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@300;400;500;600;700;800&display=swap');

        /* ── Entrance ── */
        @keyframes nb-slidein {
          from { transform: translateY(-100%); opacity: 0; }
          to   { transform: translateY(0);     opacity: 1; }
        }
        .nb-root { animation: nb-slidein 0.7s cubic-bezier(0.22,1,0.36,1) both; }

        /* ── Animated accent bar ── */
        @keyframes nb-bar {
          0%,100% { background-position: 0% 50%; }
          50%     { background-position: 100% 50%; }
        }
        .nb-topbar {
          height: 2.5px;
          background: linear-gradient(90deg, #C41E3A, #c9a24b, #7a1227, #C41E3A);
          background-size: 300% 100%;
          animation: nb-bar 5s ease infinite;
        }

        /* ── Nav link core ── */
        .nb-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 0 15px;
          height: 100%;
          font-family: 'Inter', sans-serif;
          font-weight: 700;
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #1a1410;
          text-decoration: none;
          cursor: pointer;
          white-space: nowrap;
          transition: color 0.22s ease;
        }
        .nb-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 15px;
          right: 15px;
          height: 2px;
          background: linear-gradient(90deg, #C41E3A, #c9a24b);
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 0.32s cubic-bezier(0.4,0,0.2,1);
        }
        .nb-link:hover,
        .nb-link.nb-active {
          color: #C41E3A;
        }
        .nb-link:hover::after,
        .nb-link.nb-active::after {
          transform: scaleX(1);
        }

        /* Chevron */
        .nb-chevron {
          transition: transform 0.25s ease, color 0.22s ease;
          color: #9a8a83;
        }
        .nb-link:hover .nb-chevron,
        .nb-link.nb-active .nb-chevron {
          transform: rotate(180deg);
          color: #C41E3A;
        }

        /* ── Mega dropdown ── */
        .nb-dropdown {
          position: absolute;
          top: calc(100% + 1px);
          left: 50%;
          transform: translateX(-50%) translateY(-8px);
          min-width: 340px;
          background: #0f0d0c;
          border-top: 2px solid #C41E3A;
          box-shadow: 0 32px 72px rgba(0,0,0,0.36), 0 4px 16px rgba(0,0,0,0.2);
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.22s ease, transform 0.22s cubic-bezier(0.4,0,0.2,1);
          z-index: 300;
        }
        .nb-dropdown.nb-dropdown--open {
          opacity: 1;
          pointer-events: auto;
          transform: translateX(-50%) translateY(0);
        }
        .nb-dropdown-gold-line {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(201,162,75,0.45), transparent);
        }

        /* Dropdown item */
        .nb-ditem {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 16px 22px;
          border-bottom: 1px solid rgba(255,255,255,0.055);
          cursor: pointer;
          position: relative;
          transition: background 0.18s ease;
          text-decoration: none;
        }
        .nb-ditem:last-of-type { border-bottom: none; }
        .nb-ditem:hover { background: rgba(255,255,255,0.04); }
        .nb-ditem-accent {
          position: absolute;
          left: 0; top: 16%; bottom: 16%;
          width: 2px;
          background: #C41E3A;
          transform: scaleY(0);
          transform-origin: top;
          transition: transform 0.22s ease;
        }
        .nb-ditem:hover .nb-ditem-accent { transform: scaleY(1); }
        .nb-ditem-icon {
          flex-shrink: 0;
          width: 36px; height: 36px;
          display: flex; align-items: center; justify-content: center;
          background: rgba(196,30,58,0.1);
          color: #C41E3A;
          clip-path: polygon(5px 0,100% 0,100% calc(100% - 5px),calc(100% - 5px) 100%,0 100%,0 5px);
          transition: background 0.18s ease;
        }
        .nb-ditem:hover .nb-ditem-icon { background: rgba(196,30,58,0.2); }
        .nb-ditem-text { flex: 1; min-width: 0; }
        .nb-ditem-label {
          display: block;
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          font-size: 13.5px;
          color: rgba(255,255,255,0.9);
          letter-spacing: 0.01em;
          margin-bottom: 3px;
        }
        .nb-ditem-desc {
          display: block;
          font-family: 'Inter', sans-serif;
          font-weight: 300;
          font-size: 11px;
          color: rgba(255,255,255,0.35);
          letter-spacing: 0.03em;
        }
        .nb-ditem-tag {
          flex-shrink: 0;
          font-family: 'Inter', sans-serif;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #c9a24b;
          border: 1px solid rgba(201,162,75,0.4);
          padding: 3px 9px;
          white-space: nowrap;
        }

        /* Dropdown CTA */
        .nb-dropdown-cta {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 13px 22px;
          background: linear-gradient(90deg, #C41E3A, #a01830);
          color: #fff;
          font-family: 'Inter', sans-serif;
          font-weight: 800;
          font-size: 10.5px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          text-decoration: none;
          transition: opacity 0.2s ease;
        }
        .nb-dropdown-cta:hover { opacity: 0.88; }

        /* ── CTA Button ── */
        @keyframes nb-shim {
          from { transform: translateX(-120%) skewX(-15deg); }
          to   { transform: translateX(250%)  skewX(-15deg); }
        }
        .nb-cta-btn {
          position: relative;
          overflow: hidden;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 11px 22px;
          background: linear-gradient(135deg, #C41E3A, #9b1530);
          color: #fff;
          font-family: 'Inter', sans-serif;
          font-weight: 800;
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          text-decoration: none;
          clip-path: polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%);
          box-shadow: 0 6px 22px rgba(196,30,58,0.35);
          transition: transform 0.22s ease, box-shadow 0.22s ease;
        }
        .nb-cta-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 32px rgba(196,30,58,0.5);
        }
        .nb-cta-btn:hover .nb-shim-el {
          animation: nb-shim 0.7s ease forwards;
        }
        .nb-shim-el {
          position: absolute;
          top: 0; left: 0;
          width: 40%; height: 100%;
          background: rgba(255,255,255,0.22);
          transform: translateX(-120%) skewX(-15deg);
          pointer-events: none;
        }

        /* ── Phone button ── */
        .nb-phone {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 9px 14px;
          border: 1.5px solid rgba(196,30,58,0.2);
          color: #1a1410;
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          font-size: 12px;
          letter-spacing: 0.02em;
          text-decoration: none;
          clip-path: polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%);
          transition: border-color 0.22s ease, color 0.22s ease, background 0.22s ease;
        }
        .nb-phone:hover {
          border-color: #C41E3A;
          color: #C41E3A;
          background: rgba(196,30,58,0.04);
        }

        /* ── Hamburger ── */
        .nb-ham {
          width: 44px; height: 44px;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center; gap: 5px;
          background: transparent;
          border: 1.5px solid rgba(196,30,58,0.25);
          cursor: pointer;
          transition: border-color 0.2s ease;
          flex-shrink: 0;
        }
        .nb-ham:hover { border-color: #C41E3A; }
        .nb-ham-bar {
          display: block;
          height: 1.8px;
          background: #1a1410;
          border-radius: 2px;
          transform-origin: center;
          transition: all 0.3s cubic-bezier(0.4,0,0.2,1);
        }

        /* Logo */
        .nb-logo-img {
          display: block;
          object-fit: contain;
          transition: height 0.35s ease, filter 0.3s ease;
          filter:
            drop-shadow(0 2px 12px rgba(196,30,58,0.28))
            drop-shadow(0 1px 4px rgba(0,0,0,0.15));
        }
        .nb-logo-img:hover {
          filter:
            drop-shadow(0 4px 18px rgba(196,30,58,0.48))
            drop-shadow(0 2px 8px rgba(0,0,0,0.22));
        }
        .nb-logo-wrap {
          position: relative;
          display: flex; align-items: center;
          padding: 6px 10px;
          border: 1px solid rgba(196,30,58,0.15);
          background: rgba(255,255,255,0.7);
          clip-path: polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%);
          backdrop-filter: blur(6px);
          transition: border-color 0.25s ease, background 0.25s ease;
        }
        .nb-logo-wrap:hover {
          border-color: rgba(196,30,58,0.4);
          background: rgba(255,255,255,0.9);
        }

        /* Mobile overlay */
        .nb-mobile {
          position: fixed; inset: 0;
          z-index: 999;
          background: #09080a;
          overflow-y: auto;
          transition: transform 0.45s cubic-bezier(0.22,1,0.36,1);
        }
        .nb-mobile-link-row {
          width: 100%;
          display: flex; align-items: center; justify-content: space-between;
          padding: 20px 28px;
          background: transparent; border: none;
          border-bottom: 1px solid rgba(255,255,255,0.055);
          cursor: pointer; text-align: left;
        }
        .nb-mobile-link-row:active { background: rgba(196,30,58,0.05); }
        .nb-mobile-submenu-item {
          display: flex; align-items: center; gap: 12px;
          padding: 14px 28px 14px 42px;
          border-bottom: 1px solid rgba(255,255,255,0.04);
          text-decoration: none;
          transition: background 0.15s ease;
        }
        .nb-mobile-submenu-item:hover { background: rgba(196,30,58,0.07); }

        @media (max-width: 1023px) { .nb-desktop-only { display: none !important; } }
        @media (min-width: 1024px) { .nb-mobile-only   { display: none !important; } }

        @media (prefers-reduced-motion: reduce) {
          .nb-root, .nb-topbar, .nb-link::after,
          .nb-chevron, .nb-ditem, .nb-cta-btn { animation: none !important; transition: none !important; }
        }
      `}</style>

      {/* ── Skip link ── */}
      <a
        href="#main-content"
        style={{
          position: "fixed", top: 8, left: 8, zIndex: 9999,
          padding: "7px 16px", background: "#C41E3A", color: "#fff",
          fontFamily: "'Inter',sans-serif", fontWeight: 700, fontSize: 13,
          textDecoration: "none", opacity: 0, pointerEvents: "none",
          transition: "opacity 0.2s",
        }}
        onFocus={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.pointerEvents = "auto"; }}
        onBlur={e => { e.currentTarget.style.opacity = "0"; e.currentTarget.style.pointerEvents = "none"; }}
      >
        Skip to content
      </a>

      {/* ═══════════════════════ NAVBAR ═══════════════════════ */}
      <nav
        className="nb-root"
        aria-label="Main navigation"
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
          background: scrolled ? "rgba(255,255,255,0.97)" : "rgba(255,255,255,0.88)",
          backdropFilter: "blur(22px) saturate(180%)",
          WebkitBackdropFilter: "blur(22px) saturate(180%)",
          boxShadow: scrolled
            ? "0 1px 0 rgba(196,30,58,0.15), 0 10px 40px rgba(0,0,0,0.09)"
            : "0 1px 0 rgba(0,0,0,0.07)",
          transition: "background 0.35s ease, box-shadow 0.35s ease",
        }}
      >
        <div className="nb-topbar" />

        <div style={{
          maxWidth: 1360, margin: "0 auto", padding: "0 28px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          height: scrolled ? 70 : 86,
          transition: "height 0.35s ease",
          gap: 12,
        }}>

          {/* ══ LOGO ══ */}
          <Link href="/" aria-label="DigiVector Hub — Home" style={{ textDecoration: "none", flexShrink: 0 }}>
            <div className="nb-logo-wrap">
              {/* Accent corner-cut indicator */}
              <span aria-hidden="true" style={{
                position: "absolute", top: 0, left: 0,
                width: 10, height: 10,
                background: "linear-gradient(135deg, #C41E3A 50%, transparent 50%)",
                pointerEvents: "none",
              }} />
              <Image
                src="/logo.png"
                alt="DigiVector Hub"
                width={220}
                height={70}
                priority
                className="nb-logo-img"
                style={{ width: "auto", height: scrolled ? 52 : 64 }}
              />
              {/* Live indicator dot */}
              <span aria-hidden="true" style={{
                position: "absolute", top: -4, right: -4,
                width: 8, height: 8,
                background: "#2e9e5b",
                border: "2px solid white",
                borderRadius: "50%",
              }} />
            </div>
          </Link>

          {/* ══ DESKTOP LINKS ══ */}
          <div
            className="nb-desktop-only"
            style={{ display: "flex", alignItems: "stretch", height: "100%", flex: 1, justifyContent: "center" }}
          >
            {NAV.map(item => {
              const isOpen = activeMenu === item.label;
              return (
                <div
                  key={item.label}
                  style={{ position: "relative", display: "flex", alignItems: "center" }}
                  onMouseEnter={() => { if (item.children) openMenu(item.label); }}
                  onMouseLeave={() => { if (item.children) closeMenu(); }}
                >
                  <Link
                    href={item.href}
                    className={`nb-link${isOpen ? " nb-active" : ""}`}
                    aria-haspopup={item.children ? "true" : undefined}
                    aria-expanded={item.children ? isOpen : undefined}
                  >
                    <span>{item.label}</span>
                    {item.children && (
                      <svg className="nb-chevron" width="9" height="9" viewBox="0 0 9 9" fill="none" aria-hidden="true">
                        <path d="M1.5 3L4.5 6L7.5 3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </Link>

                  {/* DROPDOWN */}
                  {item.children && (
                    <div
                      className={`nb-dropdown${isOpen ? " nb-dropdown--open" : ""}`}
                      role="menu"
                      aria-hidden={!isOpen}
                      onMouseEnter={() => { if (closeTimer.current) clearTimeout(closeTimer.current); }}
                      onMouseLeave={closeMenu}
                    >
                      <div className="nb-dropdown-gold-line" />

                      {/* Header strip */}
                      <div style={{
                        padding: "12px 22px 10px",
                        borderBottom: "1px solid rgba(255,255,255,0.055)",
                        display: "flex", alignItems: "center", gap: 8,
                      }}>
                        <span style={{
                          fontFamily: "'Inter',sans-serif",
                          fontSize: 9, fontWeight: 800,
                          letterSpacing: "0.18em", textTransform: "uppercase",
                          color: "#c9a24b",
                        }}>
                          {item.label}
                        </span>
                        <span style={{ flex: 1, height: 1, background: "rgba(201,162,75,0.2)" }} />
                      </div>

                      {/* Items */}
                      {item.children.map(child => (
                        <Link key={child.href} href={child.href} className="nb-ditem" role="menuitem">
                          <span className="nb-ditem-accent" aria-hidden="true" />
                          {child.icon && <span className="nb-ditem-icon">{child.icon}</span>}
                          <span className="nb-ditem-text">
                            <span className="nb-ditem-label">{child.label}</span>
                            {child.desc && <span className="nb-ditem-desc">{child.desc}</span>}
                          </span>
                          {child.tag && <span className="nb-ditem-tag">{child.tag}</span>}
                        </Link>
                      ))}

                      {/* Dropdown CTA */}
                      <div style={{ padding: "10px 22px 14px" }}>
                        <Link href="/contact-us" className="nb-dropdown-cta">
                          <span>Get a Free Quote</span>
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                            <path d="M2 6h8M6.5 2.5L10 6l-3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* ══ RIGHT ACTIONS ══ */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>

            {/* Phone */}
            <a href="tel:+15108366100" className="nb-phone nb-desktop-only" aria-label="Call us">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.5 12 19.79 19.79 0 011.43 3.4 2 2 0 013.42 1.22h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 9a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"
                  stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
                />
              </svg>
              (510) 836-6100
            </a>

            {/* CTA */}
            <Link href="/#quote" className="nb-cta-btn nb-desktop-only">
              <span className="nb-shim-el" aria-hidden="true" />
              <span style={{ position: "relative" }}>Get a Quote</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" style={{ position: "relative" }}>
                <path d="M2 6h8M6.5 2.5L10 6l-3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>

            {/* Hamburger */}
            <button
              className="nb-ham nb-mobile-only"
              onClick={() => setMobileOpen(v => !v)}
              aria-expanded={mobileOpen}
              aria-controls="nb-mobile"
              aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            >
              <span
                className="nb-ham-bar"
                style={{
                  width: 20,
                  background: mobileOpen ? "#C41E3A" : "#1a1410",
                  transform: mobileOpen ? "rotate(45deg) translate(4.5px, 4.5px)" : "none",
                }}
              />
              <span
                className="nb-ham-bar"
                style={{
                  width: mobileOpen ? 0 : 14,
                  opacity: mobileOpen ? 0 : 1,
                  background: "#1a1410",
                }}
              />
              <span
                className="nb-ham-bar"
                style={{
                  width: 20,
                  background: mobileOpen ? "#C41E3A" : "#1a1410",
                  transform: mobileOpen ? "rotate(-45deg) translate(4.5px, -4.5px)" : "none",
                }}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* ═══════════════════════ MOBILE DRAWER ═══════════════════════ */}
      <div
        id="nb-mobile"
        className="nb-mobile"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        style={{ transform: mobileOpen ? "translateX(0)" : "translateX(100%)", pointerEvents: mobileOpen ? "auto" : "none" }}
      >
        {/* Accent top bar */}
        <div style={{ height: 2.5, background: "linear-gradient(90deg,#C41E3A,#c9a24b,#7a1227)" }} />

        {/* Mobile header */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "18px 24px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}>
          <div style={{
            display: "flex", alignItems: "center",
            padding: "6px 10px",
            border: "1px solid rgba(196,30,58,0.25)",
            background: "rgba(255,255,255,0.06)",
          }}>
            <Image
              src="/logo.png"
              alt="DigiVector Hub"
              width={180}
              height={56}
              style={{ width: "auto", height: 46, objectFit: "contain", display: "block", filter: "brightness(0) invert(1) drop-shadow(0 2px 8px rgba(196,30,58,0.4))" }}
            />
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation"
            style={{
              width: 40, height: 40,
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)",
              cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
              transition: "border-color 0.2s, background 0.2s",
            }}
            onMouseEnter={e => { const b = e.currentTarget; b.style.borderColor = "#C41E3A"; b.style.background = "rgba(196,30,58,0.1)"; }}
            onMouseLeave={e => { const b = e.currentTarget; b.style.borderColor = "rgba(255,255,255,0.1)"; b.style.background = "rgba(255,255,255,0.06)"; }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 3l10 10M3 13L13 3" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Nav links */}
        <nav aria-label="Mobile navigation">
          {NAV.map((item, i) => (
            <div key={item.label}>
              {item.children ? (
                <button
                  className="nb-mobile-link-row"
                  style={{
                    opacity: mobileOpen ? 1 : 0,
                    transform: mobileOpen ? "translateX(0)" : "translateX(24px)",
                    transition: `opacity 0.45s ${i * 0.06 + 0.1}s ease, transform 0.45s ${i * 0.06 + 0.1}s cubic-bezier(0.22,1,0.36,1)`,
                  }}
                  onClick={() => {
                    setMobileExpanded(v => v === item.label ? null : item.label);
                  }}
                  aria-expanded={mobileExpanded === item.label}
                >
                  <span style={{
                    fontFamily: "'Anton',sans-serif",
                    fontWeight: 400, fontSize: 22,
                    letterSpacing: "0.01em",
                    color: mobileExpanded === item.label ? "#C41E3A" : "rgba(255,255,255,0.92)",
                    transition: "color 0.2s",
                  }}>
                    {item.label}
                  </span>
                  <svg
                    width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"
                    style={{
                      transition: "transform 0.25s ease",
                      transform: mobileExpanded === item.label ? "rotate(90deg)" : "rotate(0)",
                      flexShrink: 0,
                    }}
                  >
                    <path d="M6 4l4 4-4 4" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              ) : (
                <Link
                  href={item.href}
                  className="nb-mobile-link-row"
                  style={{
                    opacity: mobileOpen ? 1 : 0,
                    transform: mobileOpen ? "translateX(0)" : "translateX(24px)",
                    transition: `opacity 0.45s ${i * 0.06 + 0.1}s ease, transform 0.45s ${i * 0.06 + 0.1}s cubic-bezier(0.22,1,0.36,1)`,
                    textDecoration: "none",
                  }}
                  onClick={() => setMobileOpen(false)}
                >
                  <span style={{
                    fontFamily: "'Anton',sans-serif",
                    fontWeight: 400, fontSize: 22,
                    letterSpacing: "0.01em",
                    color: "rgba(255,255,255,0.92)",
                  }}>
                    {item.label}
                  </span>
                </Link>
              )}

              {item.children && (
                <div style={{
                  maxHeight: mobileExpanded === item.label ? 500 : 0,
                  overflow: "hidden",
                  transition: "max-height 0.4s cubic-bezier(0.4,0,0.2,1)",
                  background: "rgba(255,255,255,0.02)",
                }}>
                  {item.children.map(child => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="nb-mobile-submenu-item"
                      onClick={() => setMobileOpen(false)}
                    >
                      {child.icon && (
                        <span style={{
                          width: 32, height: 32, flexShrink: 0,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          background: "rgba(196,30,58,0.12)", color: "#C41E3A",
                        }}>
                          {child.icon}
                        </span>
                      )}
                      <span>
                        <span style={{ display: "block", fontFamily: "'Inter',sans-serif", fontWeight: 600, fontSize: 14, color: "rgba(255,255,255,0.82)" }}>
                          {child.label}
                        </span>
                        {child.desc && (
                          <span style={{ display: "block", fontFamily: "'Inter',sans-serif", fontSize: 11, color: "rgba(255,255,255,0.3)", marginTop: 2 }}>
                            {child.desc}
                          </span>
                        )}
                      </span>
                      {child.tag && (
                        <span style={{
                          marginLeft: "auto", flexShrink: 0,
                          fontFamily: "'Inter',sans-serif", fontSize: 9, fontWeight: 800,
                          color: "#c9a24b", border: "1px solid rgba(201,162,75,0.4)",
                          padding: "2px 7px", letterSpacing: "0.08em", textTransform: "uppercase",
                        }}>
                          {child.tag}
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Mobile bottom actions */}
        <div style={{ padding: "24px 24px 32px", display: "flex", flexDirection: "column", gap: 10 }}>
          <Link
            href="/#quote"
            onClick={() => setMobileOpen(false)}
            style={{
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              padding: "15px 24px",
              background: "linear-gradient(135deg,#C41E3A,#9b1530)",
              color: "#fff",
              fontFamily: "'Inter',sans-serif", fontWeight: 800,
              fontSize: 11.5, letterSpacing: "0.14em", textTransform: "uppercase",
              textDecoration: "none",
              boxShadow: "0 8px 28px rgba(196,30,58,0.4)",
              clipPath: "polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%)",
            }}
          >
            Get a Free Quote
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
              <path d="M2 6.5h9M6.5 2L11 6.5 6.5 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>

          <a
            href="tel:+15108366100"
            style={{
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              padding: "13px 24px",
              border: "1.5px solid rgba(255,255,255,0.12)",
              color: "rgba(255,255,255,0.7)",
              fontFamily: "'Inter',sans-serif", fontWeight: 600,
              fontSize: 13, letterSpacing: "0.03em",
              textDecoration: "none",
              transition: "border-color 0.2s",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.5 12 19.79 19.79 0 011.43 3.4 2 2 0 013.42 1.22h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 9a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            (510) 836-6100
          </a>

          {/* Email + Social row */}
          <div style={{
            marginTop: 6,
            display: "flex", alignItems: "center", justifyContent: "space-between",
          }}>
            <a
              href="mailto:support@digivectorhub.us"
              style={{ fontFamily: "'Inter',sans-serif", fontSize: 11.5, color: "rgba(255,255,255,0.3)", textDecoration: "none" }}
            >
              support@digivectorhub.us
            </a>
          </div>
        </div>
      </div>

      {/* Overlay backdrop (mobile) */}
      {mounted && mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          style={{
            position: "fixed", inset: 0, zIndex: 998,
            background: "rgba(0,0,0,0.5)",
            backdropFilter: "blur(4px)",
          }}
        />
      )}
    </>
  );
}