"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SITE_STATS } from "@/lib/site-data";
import { PATCHES_FAQS } from "@/lib/faqs";
import FaqSection from "@/components/FaqSection";

/* ============================================================================
   CONSTANTS
============================================================================ */

const PATCH_IMAGES = [
  { id: 1, src: "/pat1.png", alt: "Custom embroidered patch design 1" },
  { id: 2, src: "/pat2.png", alt: "Custom embroidered patch design 2" },
  { id: 3, src: "/pat3.png", alt: "Custom embroidered patch design 3" },
  { id: 4, src: "/pat4.png", alt: "Custom embroidered patch design 4" },
  { id: 5, src: "/pat5.png", alt: "Custom embroidered patch design 5" },
  { id: 6, src: "/pat6.png", alt: "Custom embroidered patch design 6" },
  { id: 107, src: "/image7.png", alt: "POW comic patch — custom embroidery" },
] as const;

const PATCH_TYPES = [
  {
    name: "Embroidered",
    desc: "Classic raised-thread texture, the most popular choice for team and brand patches.",
    border: "Merrowed Edge",
  },
  {
    name: "Woven",
    desc: "Flat, finely detailed finish ideal for intricate logos and small text.",
    border: "Heat-Cut Edge",
  },
  {
    name: "PVC / Rubber",
    desc: "Durable, weatherproof patches with bold 3D relief — built for outdoor gear.",
    border: "Molded Edge",
  },
  {
    name: "Leather",
    desc: "Premium debossed or laser-engraved leather for caps and heritage branding.",
    border: "Stitched Edge",
  },
];

const BACKING_OPTIONS = ["Iron-On", "Velcro Hook", "Sew-On", "Adhesive", "Pin Back", "Magnetic"];

const PROCESS_STEPS = [
  { num: "I", title: "Design Approval", body: "We convert your artwork into a patch-ready mockup with accurate thread colors and sizing." },
  { num: "II", title: "Sample Production", body: "A physical sample patch is produced for your approval before full production begins." },
  { num: "III", title: "Bulk Manufacturing", body: "Once approved, your full order is produced with consistent quality across every piece." },
  { num: "IV", title: "Quality & Shipping", body: "Every batch is inspected for thread density and edge finish before it ships to you." },
];

/* ============================================================================
   HOOKS
============================================================================ */

function useReveal<T extends HTMLElement = HTMLDivElement>(threshold = 0.12) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, visible };
}

function useCountUp(target: number, durationMs: number, start: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf: number;
    const startTime = performance.now();
    function tick(now: number) {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, durationMs]);
  return value;
}

/* ============================================================================
   SMALL COMPONENTS
============================================================================ */

function Reveal({
  children,
  className = "",
  delayMs = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${visible ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"} ${className}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}

/* ============================================================================
   FLIP CARD — patch front (image) / back (details), click to flip
============================================================================ */

function PatchFlipCard({
  image,
  index,
}: {
  image: { src: string; alt: string; id: number };
  index: number;
}) {
  const [flipped, setFlipped] = useState(false);
  const patchType = PATCH_TYPES[index % PATCH_TYPES.length];

  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      className="flip-card"
      aria-label={`Toggle details for ${image.alt}`}
    >
      <div className={`flip-card-inner ${flipped ? "flip-card-flipped" : ""}`}>
        {/* Front face — the patch image, presented like a medallion */}
        <div className="flip-face flip-face-front">
          <div className="flip-face-ring" />
          <div className="flip-image-wrap">
            <Image src={image.src} alt={image.alt} width={300} height={300} className="flip-image" />
          </div>
          <span className="flip-card-number">{String(image.id).padStart(2, "0")}</span>
          <span className="flip-card-hint">Tap for details</span>
        </div>

        {/* Back face — patch type details */}
        <div className="flip-face flip-face-back">
          <span className="flip-back-eyebrow">Patch Type</span>
          <h3 className="flip-back-title">{patchType.name}</h3>
          <p className="flip-back-desc">{patchType.desc}</p>
          <div className="flip-back-divider" />
          <p className="flip-back-meta">
            <span className="flip-back-meta-label">Edge Finish</span>
            <span className="flip-back-meta-value">{patchType.border}</span>
          </p>
        </div>
      </div>
    </button>
  );
}

/* ============================================================================
   MAIN COMPONENT
============================================================================ */

export default function PatchesPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const galleryReveal = useReveal<HTMLDivElement>(0.05);
  const typesReveal = useReveal<HTMLDivElement>();
  const backingReveal = useReveal<HTMLDivElement>();
  const processReveal = useReveal<HTMLDivElement>();

  const patchesStat = useCountUp(SITE_STATS.designsDelivered, 1500, mounted);
  const typesStat = useCountUp(SITE_STATS.patchTypes, 700, mounted);
  const backingStat = useCountUp(SITE_STATS.backingOptions, 700, mounted);

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#FCFAF8]">
      {/* ============================ AMBIENT BACKGROUND ============================ */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="mesh-blob mesh-blob-1" />
        <div className="mesh-blob mesh-blob-2" />
        <div className="grain-overlay" />
        <svg className="absolute inset-0 h-full w-full opacity-[0.035]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="weave-bg" width="16" height="16" patternUnits="userSpaceOnUse">
              <path d="M0 0h16M0 8h16M0 16h16" stroke="#1A1410" strokeWidth="0.5" />
              <path d="M0 0v16M8 0v16M16 0v16" stroke="#1A1410" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#weave-bg)" />
        </svg>
      </div>

      {/* ============================ SECTION 01 — CENTERED SEAL HERO ============================ */}
      <header className="relative z-10 px-6 pb-16 pt-32 md:px-12 lg:px-20">
        <div className="mx-auto max-w-3xl text-center">
          <div
            className={`transition-all duration-1000 ease-out ${
              mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <span className="eyebrow-badge">
              <span className="eyebrow-dot" />
              Custom Patches
            </span>

            <h1 className="hero-heading mt-7">
              <span className="heading-thin block">CRAFTED EMBLEMS,</span>
              <span className="heading-bold block">STITCHED TO LAST</span>
            </h1>

            <p className="mx-auto mt-6 max-w-lg text-[15px] font-light leading-relaxed text-[#7A6962]">
              From embroidered classics to rugged PVC — every patch is built with precision stitching,
              accurate color matching, and edge finishing that holds up for years.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a href="/contact-us" className="cta-button group">
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Design Your Patch
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="cta-shine" />
              </a>
            </div>
          </div>

          {/* Seal-style center stat ring */}
          <Reveal delayMs={200} className="mt-14">
            <div className="seal-stats">
              <div className="seal-stat">
                <p className="seal-stat-number">{patchesStat.toLocaleString()}+</p>
                <p className="seal-stat-label">Designs Delivered</p>
              </div>
              <div className="seal-divider-ornament">
                <span className="seal-divider-dot" />
              </div>
              <div className="seal-stat">
                <p className="seal-stat-number">{typesStat}</p>
                <p className="seal-stat-label">Patch Types</p>
              </div>
              <div className="seal-divider-ornament">
                <span className="seal-divider-dot" />
              </div>
              <div className="seal-stat">
                <p className="seal-stat-number">{backingStat}</p>
                <p className="seal-stat-label">Backing Options</p>
              </div>
            </div>
          </Reveal>
        </div>
      </header>

      {/* ====================== SECTION 02 — FLIP-CARD MEDALLION GALLERY ====================== */}
      <section className="relative z-10 px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <div
            ref={galleryReveal.ref}
            className={`mx-auto max-w-xl text-center transition-all duration-1000 ease-out ${
              galleryReveal.visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="section-eyebrow justify-center">
              <span className="ornament-diamond" />
              <span className="section-eyebrow-label">The Collection</span>
              <span className="ornament-diamond" />
            </div>
            <h2 className="section-heading mt-4">Six Featured Designs</h2>
            <p className="mt-4 text-[14px] font-light leading-relaxed text-[#7A6962]">
              Click any medallion to reveal its patch type and finishing details.
            </p>
          </div>

          <div className="flip-grid">
            {PATCH_IMAGES.map((img, i) => (
              <Reveal key={img.id} delayMs={i * 90}>
                <PatchFlipCard image={img} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ====================== SECTION 03 — PATCH TYPES (fabric swatch style) ====================== */}
      <section className="relative z-10 px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <div
            ref={typesReveal.ref}
            className={`mx-auto max-w-xl text-center transition-all duration-1000 ease-out ${
              typesReveal.visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="section-eyebrow justify-center">
              <span className="ornament-diamond" />
              <span className="section-eyebrow-label">Materials</span>
              <span className="ornament-diamond" />
            </div>
            <h2 className="section-heading mt-4">Choose Your Finish</h2>
          </div>

          <div className="swatch-grid">
            {PATCH_TYPES.map((t, i) => (
              <Reveal key={t.name} delayMs={i * 100}>
                <div className="swatch-card">
                  <div className="swatch-texture" />
                  <div className="swatch-content">
                    <span className="swatch-roman">{["I", "II", "III", "IV"][i]}</span>
                    <h3 className="swatch-title">{t.name}</h3>
                    <p className="swatch-desc">{t.desc}</p>
                    <span className="swatch-tag">{t.border}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ====================== SECTION 04 — BACKING OPTIONS RIBBON ====================== */}
      <section className="relative z-10 px-6 py-16 md:px-12 lg:px-20">
        <div className="mx-auto max-w-4xl">
          <div
            ref={backingReveal.ref}
            className={`backing-banner transition-all duration-1000 ease-out ${
              backingReveal.visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="backing-banner-edge" />
            <div className="relative z-10">
              <p className="backing-banner-label">Available Backing Options</p>
              <div className="backing-chip-row">
                {BACKING_OPTIONS.map((b) => (
                  <span key={b} className="backing-chip">
                    {b}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================== SECTION 05 — VERTICAL ROMAN-NUMERAL PROCESS ====================== */}
      <section className="relative z-10 px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-4xl">
          <div
            ref={processReveal.ref}
            className={`mx-auto max-w-xl text-center transition-all duration-1000 ease-out ${
              processReveal.visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="section-eyebrow justify-center">
              <span className="ornament-diamond" />
              <span className="section-eyebrow-label">How We Build It</span>
              <span className="ornament-diamond" />
            </div>
            <h2 className="section-heading mt-4">From Concept to Patch</h2>
          </div>

          <div className="roman-process-grid">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.num} delayMs={i * 100}>
                <div className="roman-card">
                  <span className="roman-numeral">{step.num}</span>
                  <h3 className="roman-title">{step.title}</h3>
                  <p className="roman-body">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FaqSection items={PATCHES_FAQS} sectionNum="04" />

      {/* ================================ CLOSING CTA ================================ */}
      <section className="relative z-10 px-6 pb-28 md:px-12 lg:px-20">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <div className="closing-seal">
              <div className="closing-seal-ring" />
              <h3 className="closing-seal-title">Ready to Stitch Your Story?</h3>
              <p className="closing-seal-body">
                Send your design and get a free quote with patch type recommendations and pricing.
              </p>
              <a href="/contact-us" className="closing-cta-button group">
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Get Your Free Quote
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="cta-shine" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Anton&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Inter:wght@200;300;400;500;600;700;800;900&display=swap");

        body {
          font-family: "Inter", sans-serif;
        }

        /* ============================ MESH BACKGROUND ============================ */
        .mesh-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(100px);
          opacity: 0.18;
          will-change: transform;
        }
        .mesh-blob-1 {
          width: 520px;
          height: 520px;
          top: -160px;
          left: 50%;
          transform: translateX(-50%);
          background: radial-gradient(circle, #c41e3a 0%, transparent 70%);
          animation: drift1 26s ease-in-out infinite;
        }
        .mesh-blob-2 {
          width: 460px;
          height: 460px;
          bottom: -160px;
          right: -100px;
          background: radial-gradient(circle, #c9a24b 0%, transparent 70%);
          opacity: 0.12;
          animation: drift2 30s ease-in-out infinite;
        }
        @keyframes drift1 {
          0%, 100% { transform: translateX(-50%) translateY(0) scale(1); }
          50% { transform: translateX(-50%) translateY(40px) scale(1.08); }
        }
        @keyframes drift2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-30px, -40px) scale(1.1); }
        }
        .grain-overlay {
          position: absolute;
          inset: 0;
          opacity: 0.02;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }

        /* ================================ EYEBROW ================================= */
        .eyebrow-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          clip-path: polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%);
          border: 1px solid rgba(196, 30, 58, 0.3);
          background: linear-gradient(135deg, rgba(196, 30, 58, 0.08), rgba(201, 162, 75, 0.06));
          padding: 9px 22px;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #c41e3a;
          box-shadow: 0 2px 12px -4px rgba(196, 30, 58, 0.25);
        }
        .eyebrow-dot {
          width: 6px;
          height: 6px;
          background: #c41e3a;
          animation: pulse-dot 1.8s ease-in-out infinite;
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(196, 30, 58, 0.5); }
          50% { opacity: 0.6; box-shadow: 0 0 0 5px rgba(196, 30, 58, 0); }
        }

        /* ================================== HERO =================================== */
        .hero-heading {
          line-height: 1.05;
          color: #1a1410;
        }
        .heading-thin {
          font-family: "Cormorant Garamond", serif;
          font-style: italic;
          font-weight: 500;
          letter-spacing: 0.01em;
          font-size: clamp(1.6rem, 3.4vw, 2.3rem);
          color: #6b5b56;
        }
        .heading-bold {
          font-family: "Anton", sans-serif;
          font-weight: 400;
          letter-spacing: 0.005em;
          font-size: clamp(2.4rem, 5.6vw, 3.8rem);
          background: linear-gradient(100deg, #c41e3a 10%, #7a1227 55%, #c41e3a 90%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: shine-text 7s linear infinite;
        }
        @keyframes shine-text {
          to { background-position: 200% center; }
        }

        /* ================================ BUTTONS ================================== */
        .cta-button,
        .closing-cta-button {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          clip-path: polygon(14px 0, 100% 0, calc(100% - 14px) 100%, 0 100%);
          background: linear-gradient(135deg, #c41e3a 0%, #a01830 100%);
          padding: 16px 32px;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: white;
          text-decoration: none;
          box-shadow: 0 14px 30px -12px rgba(196, 30, 58, 0.55);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .cta-button:hover,
        .closing-cta-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 20px 38px -12px rgba(196, 30, 58, 0.65);
        }
        .cta-shine {
          position: absolute;
          top: 0;
          left: -120%;
          width: 60%;
          height: 100%;
          background: linear-gradient(120deg, transparent, rgba(255, 255, 255, 0.35), transparent);
          transform: skewX(-20deg);
          transition: left 0.7s ease;
        }
        .cta-button:hover .cta-shine,
        .closing-cta-button:hover .cta-shine {
          left: 130%;
        }

        /* ============================== SEAL STATS ROW =============================== */
        .seal-stats {
          display: inline-flex;
          align-items: center;
          gap: 28px;
          padding: 26px 40px;
          border: 1px solid #e5d2cc;
          background: rgba(255, 255, 255, 0.6);
          backdrop-filter: blur(10px);
          clip-path: polygon(20px 0, calc(100% - 20px) 0, 100% 50%, calc(100% - 20px) 100%, 20px 100%, 0 50%);
        }
        .seal-stat {
          text-align: center;
        }
        .seal-stat-number {
          font-family: "Anton", sans-serif;
          font-size: clamp(1.5rem, 2.6vw, 1.9rem);
          color: #1a1410;
        }
        .seal-stat-label {
          margin-top: 2px;
          font-size: 9.5px;
          font-weight: 300;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #9a8a83;
          white-space: nowrap;
        }
        .seal-divider-ornament {
          display: flex;
          align-items: center;
        }
        .seal-divider-dot {
          width: 5px;
          height: 5px;
          background: #c9a24b;
          transform: rotate(45deg);
        }

        /* =============================== SECTION HEADS ============================== */
        .section-eyebrow {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .section-eyebrow-label {
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #c41e3a;
        }
        .section-heading {
          font-family: "Anton", sans-serif;
          font-weight: 400;
          font-size: clamp(1.7rem, 3.4vw, 2.3rem);
          letter-spacing: 0.002em;
          color: #1a1410;
          line-height: 1.15;
        }
        .ornament-diamond {
          width: 7px;
          height: 7px;
          background: #c9a24b;
          transform: rotate(45deg);
        }

        /* ============================ FLIP-CARD MEDALLION GALLERY ============================ */
        .flip-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 22px;
          margin-top: 46px;
        }
        @media (min-width: 640px) {
          .flip-grid { grid-template-columns: repeat(3, 1fr); }
        }
        .flip-card {
          width: 100%;
          aspect-ratio: 1 / 1;
          padding: 0;
          border: none;
          background: none;
          cursor: pointer;
          perspective: 1200px;
        }
        .flip-card-inner {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          transition: transform 0.7s cubic-bezier(0.34, 1.2, 0.4, 1);
        }
        .flip-card-flipped {
          transform: rotateY(180deg);
        }
        .flip-face {
          position: absolute;
          inset: 0;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          border-radius: 50%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .flip-face-front {
          background: radial-gradient(circle at 50% 35%, #ffffff, #fff7f4);
          border: 3px double #e5d2cc;
          box-shadow: 0 24px 48px -20px rgba(26, 20, 16, 0.3), inset 0 0 0 8px rgba(255, 255, 255, 0.5);
        }
        .flip-face-ring {
          position: absolute;
          inset: 14px;
          border-radius: 50%;
          border: 1.5px dashed rgba(196, 30, 58, 0.25);
        }
        .flip-image-wrap {
          position: relative;
          width: 64%;
          height: 64%;
          border-radius: 50%;
          overflow: hidden;
          box-shadow: 0 8px 20px -8px rgba(26, 20, 16, 0.3);
        }
        .flip-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .flip-card-number {
          position: absolute;
          top: 16px;
          left: 16px;
          font-family: "Anton", sans-serif;
          font-size: 12px;
          color: #c41e3a;
        }
        .flip-card-hint {
          position: absolute;
          bottom: 16px;
          font-size: 9.5px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #b8a8a2;
        }
        .flip-face-back {
          background: linear-gradient(160deg, #1a1410, #2a1c18);
          border: 3px double rgba(201, 162, 75, 0.4);
          transform: rotateY(180deg);
          padding: 22px;
          text-align: center;
          box-shadow: 0 24px 48px -20px rgba(26, 20, 16, 0.5);
        }
        .flip-back-eyebrow {
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #c9a24b;
        }
        .flip-back-title {
          font-family: "Anton", sans-serif;
          font-size: 18px;
          color: white;
          margin-top: 8px;
        }
        .flip-back-desc {
          margin-top: 8px;
          font-size: 11px;
          font-weight: 300;
          line-height: 1.5;
          color: rgba(255, 255, 255, 0.65);
        }
        .flip-back-divider {
          width: 28px;
          height: 1px;
          background: rgba(201, 162, 75, 0.5);
          margin: 12px auto;
        }
        .flip-back-meta {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .flip-back-meta-label {
          font-size: 8.5px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.4);
        }
        .flip-back-meta-value {
          font-size: 12px;
          font-weight: 700;
          color: #c9a24b;
        }

        /* ============================== SWATCH CARDS ================================ */
        .swatch-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
          gap: 18px;
          margin-top: 44px;
        }
        .swatch-card {
          position: relative;
          height: 240px;
          border: 1px solid #f0dcd6;
          clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px));
          overflow: hidden;
          box-shadow: 0 20px 44px -22px rgba(26, 20, 16, 0.28);
        }
        .swatch-texture {
          position: absolute;
          inset: 0;
          background: linear-gradient(155deg, #fff7f4 0%, #ffffff 60%, #fdf2ee 100%);
          background-image:
            repeating-linear-gradient(45deg, rgba(196, 30, 58, 0.035) 0px, rgba(196, 30, 58, 0.035) 1px, transparent 1px, transparent 8px),
            repeating-linear-gradient(-45deg, rgba(196, 30, 58, 0.035) 0px, rgba(196, 30, 58, 0.035) 1px, transparent 1px, transparent 8px);
        }
        .swatch-content {
          position: relative;
          z-index: 1;
          height: 100%;
          padding: 26px;
          display: flex;
          flex-direction: column;
        }
        .swatch-roman {
          font-family: "Cormorant Garamond", serif;
          font-style: italic;
          font-size: 22px;
          color: #c9a24b;
          margin-bottom: 10px;
        }
        .swatch-title {
          font-size: 18px;
          font-weight: 800;
          color: #1a1410;
          letter-spacing: -0.01em;
          margin-bottom: 10px;
        }
        .swatch-desc {
          font-size: 13px;
          font-weight: 300;
          line-height: 1.6;
          color: #7a6962;
          flex: 1;
        }
        .swatch-tag {
          align-self: flex-start;
          margin-top: 12px;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #c41e3a;
          padding: 6px 12px;
          border: 1px solid rgba(196, 30, 58, 0.25);
          clip-path: polygon(6px 0, 100% 0, calc(100% - 6px) 100%, 0 100%);
        }

        /* ============================== BACKING BANNER ================================ */
        .backing-banner {
          position: relative;
          padding: 36px 36px;
          background: linear-gradient(135deg, #1a1410 0%, #2a1c18 100%);
          clip-path: polygon(0 20px, 20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%);
          overflow: hidden;
        }
        .backing-banner-edge {
          position: absolute;
          inset: 0;
          pointer-events: none;
          clip-path: polygon(0 20px, 20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%);
          background: linear-gradient(135deg, rgba(196, 30, 58, 0.5), transparent 40%, transparent 60%, rgba(201, 162, 75, 0.4));
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          padding: 1.5px;
          -webkit-mask-composite: xor;
          mask-composite: exclude;
        }
        .backing-banner-label {
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #c9a24b;
          margin-bottom: 18px;
          text-align: center;
        }
        .backing-chip-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 10px;
        }
        .backing-chip {
          padding: 9px 18px;
          font-size: 12.5px;
          font-weight: 700;
          letter-spacing: 0.04em;
          color: white;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.18);
          clip-path: polygon(7px 0, 100% 0, calc(100% - 7px) 100%, 0 100%);
        }

        /* ============================ ROMAN-NUMERAL PROCESS ============================== */
        .roman-process-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 18px;
          margin-top: 44px;
        }
        .roman-card {
          position: relative;
          border-top: 2px solid #c41e3a;
          padding: 24px 6px 0;
        }
        .roman-numeral {
          display: block;
          font-family: "Cormorant Garamond", serif;
          font-style: italic;
          font-size: 32px;
          color: #c9a24b;
          margin-bottom: 12px;
        }
        .roman-title {
          font-size: 15.5px;
          font-weight: 800;
          color: #1a1410;
          margin-bottom: 8px;
        }
        .roman-body {
          font-size: 13px;
          font-weight: 300;
          line-height: 1.6;
          color: #7a6962;
        }

        /* ============================== CLOSING SEAL ================================= */
        .closing-seal {
          position: relative;
          text-align: center;
          padding: 56px 32px;
          border: 1px solid #e5d2cc;
          background: radial-gradient(circle at 50% 0%, rgba(196, 30, 58, 0.05), transparent 60%);
        }
        .closing-seal-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 140px;
          height: 140px;
          transform: translate(-50%, -50%);
          border: 1.5px dashed rgba(201, 162, 75, 0.3);
          border-radius: 50%;
          pointer-events: none;
        }
        .closing-seal-title {
          position: relative;
          font-family: "Anton", sans-serif;
          font-weight: 400;
          font-size: clamp(1.5rem, 3vw, 2rem);
          color: #1a1410;
          margin-bottom: 12px;
        }
        .closing-seal-body {
          position: relative;
          font-size: 14.5px;
          font-weight: 300;
          line-height: 1.6;
          color: #7a6962;
          margin-bottom: 28px;
          max-width: 440px;
          margin-left: auto;
          margin-right: auto;
        }

        @media (max-width: 640px) {
          .seal-stats {
            flex-direction: column;
            gap: 16px;
            padding: 20px 24px;
            clip-path: none;
            border-radius: 0;
            width: 100%;
            max-width: 320px;
          }
          .seal-divider-ornament { display: none; }
        }

        @media (prefers-reduced-motion: reduce) {
          .mesh-blob,
          .eyebrow-dot,
          .heading-bold {
            animation: none !important;
          }
          .flip-card-inner,
          .cta-button,
          .closing-cta-button {
            transition: none !important;
          }
        }
      `}</style>
    </main>
  );
}