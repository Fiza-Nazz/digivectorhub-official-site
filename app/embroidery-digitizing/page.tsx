"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useCallback } from "react";
import { SITE_STATS } from "@/lib/site-data";
import { EMBROIDERY_FAQS } from "@/lib/faqs";
import FaqSection from "@/components/FaqSection";

/* ============================================================================
   CONSTANTS
============================================================================ */

const HERO_STATS = [
  { value: SITE_STATS.designsLabel, label: "Designs Digitized" },
  { value: SITE_STATS.satisfactionLabel, label: "Client Satisfaction" },
  { value: SITE_STATS.turnaroundLabel, label: "Standard Turnaround" },
];

const GALLERY_IMAGES = [
  { id: 4, src: "/emb4.png", alt: "Embroidery digitizing sample 4" },
  { id: 7, src: "/emb7.png", alt: "Embroidery digitizing sample 7" },
  { id: 8, src: "/emb8.png", alt: "Embroidery digitizing sample 8" },
  { id: 14, src: "/emb14.png", alt: "Embroidery digitizing sample 14" },
  { id: 15, src: "/emb15.png", alt: "Embroidery digitizing sample 15" },
  { id: 16, src: "/emb16.png", alt: "Embroidery digitizing sample 16" },
  { id: 17, src: "/emb17.png", alt: "Embroidery digitizing sample 17" },
  { id: 24, src: "/emb24.png", alt: "Embroidery digitizing sample 24" },
  { id: 104, src: "/image4.png", alt: "Lion logo — embroidery digitizing" },
  { id: 105, src: "/image5.png", alt: "Spider-Man design — embroidery digitizing" },
  { id: 106, src: "/image6.png", alt: "Money stack design — embroidery digitizing" },
] as const;

const FORMATS = ["DST", "PES", "EXP", "JEF", "VP3", "XXX", "HUS", "AI / EPS"];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Upload Your Artwork",
    body: "Send your logo, design, or reference image in any common format. Vector or high-resolution raster both work.",
  },
  {
    num: "02",
    title: "Digitizing & Stitch Mapping",
    body: "Our digitizers map every stitch path, density, and underlay setting by hand for clean, fabric-accurate results.",
  },
  {
    num: "03",
    title: "Test Stitch-Out",
    body: "Every file is test-stitched on real fabric before delivery to catch puckering, gaps, or thread-break risks.",
  },
  {
    num: "04",
    title: "File Delivery",
    body: "Receive your production-ready file in your required format — DST, PES, EXP, and more — typically within 24 hours.",
  },
];

const SERVICES = [
  {
    title: "Logo Digitizing",
    body: "Clean, accurate conversion of brand logos and wordmarks into stitch-ready files for caps, polos, and uniforms.",
  },
  {
    title: "Patch Digitizing",
    body: "Dense, durable stitch files optimized for embroidered patches — including merrowed and laser-cut borders.",
  },
  {
    title: "Photo-Stitch & Portraits",
    body: "Advanced shading and gradient techniques for photo-realistic embroidered portraits and detailed artwork.",
  },
  {
    title: "Bulk & Wholesale Orders",
    body: "Volume digitizing for apparel brands and embroidery shops with recurring production needs.",
  },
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

function StatBlock({ value, label, delayMs }: { value: string; label: string; delayMs: number }) {
  const isNumeric = /^[\d,]+$/.test(value.replace(/[%+]/g, "").replace(/h$/, ""));
  const numericTarget = isNumeric ? parseInt(value.replace(/[^\d]/g, ""), 10) : 0;
  const { ref, visible } = useReveal<HTMLDivElement>(0.4);
  const counted = useCountUp(numericTarget, 1600, visible && isNumeric);
  const suffix = value.replace(/[\d,]/g, "");

  return (
    <div ref={ref} className="hero-stat" style={{ transitionDelay: `${delayMs}ms` }}>
      <p className="hero-stat-number">{isNumeric ? `${counted.toLocaleString()}${suffix}` : value}</p>
      <p className="hero-stat-label">{label}</p>
    </div>
  );
}

function Lightbox({
  images,
  activeIndex,
  onClose,
  onNavigate,
}: {
  images: readonly { src: string; alt: string; id: number }[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (next: number) => void;
}) {
  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (activeIndex === null) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((activeIndex + 1) % images.length);
      if (e.key === "ArrowLeft") onNavigate((activeIndex - 1 + images.length) % images.length);
    },
    [activeIndex, images.length, onClose, onNavigate]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  if (activeIndex === null) return null;
  const img = images[activeIndex];

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <button className="lightbox-close" onClick={onClose} aria-label="Close">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M6 6l12 12M18 6 6 18" stroke="white" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      <button
        className="lightbox-nav lightbox-nav-prev"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate((activeIndex - 1 + images.length) % images.length);
        }}
        aria-label="Previous image"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M15 18l-6-6 6-6" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div className="lightbox-frame" onClick={(e) => e.stopPropagation()}>
        <Image src={img.src} alt={img.alt} width={1000} height={1000} className="lightbox-image" />
        <div className="lightbox-counter">
          {String(activeIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
        </div>
      </div>

      <button
        className="lightbox-nav lightbox-nav-next"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate((activeIndex + 1) % images.length);
        }}
        aria-label="Next image"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M9 6l6 6-6 6" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}

/* ============================================================================
   MAIN COMPONENT
============================================================================ */

export default function EmbroideryDigitizingPage() {
  const [mounted, setMounted] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [visibleCount, setVisibleCount] = useState(12);

  useEffect(() => setMounted(true), []);

  const heroReveal = useReveal<HTMLDivElement>(0.05);
  const servicesReveal = useReveal<HTMLDivElement>();
  const galleryReveal = useReveal<HTMLDivElement>(0.02);
  const processReveal = useReveal<HTMLDivElement>();
  const formatsReveal = useReveal<HTMLDivElement>();

  const visibleImages = GALLERY_IMAGES.slice(0, visibleCount);
  const hasMore = visibleCount < GALLERY_IMAGES.length;

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#FCFAF8]">
      {/* ============================ AMBIENT BACKGROUND ============================ */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="mesh-blob mesh-blob-1" />
        <div className="mesh-blob mesh-blob-2" />
        <div className="mesh-blob mesh-blob-3" />
        <div className="grain-overlay" />
        <svg className="absolute inset-0 h-full w-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="stitch-bg" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="11" x2="22" y2="11" stroke="#1A1410" strokeWidth="1" strokeDasharray="4 5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#stitch-bg)" />
        </svg>
        <div className="diag-slash diag-slash-1" />
        <div className="diag-slash diag-slash-2" />
      </div>

      {/* ================================== HERO ================================== */}
      <header className="relative z-10 px-6 pb-16 pt-32 md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <div
            ref={heroReveal.ref}
            className={`mx-auto max-w-3xl text-center transition-all duration-1000 ease-out ${
              heroReveal.visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <span className="eyebrow-badge">
              <span className="eyebrow-dot" />
              Our Craft
            </span>

            <h1 className="hero-heading mt-6">
              <span className="heading-thin block">PRECISION</span>
              <span className="heading-bold block">EMBROIDERY DIGITIZING</span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-[15px] font-light leading-relaxed text-[#7A6962]">
              Every logo, patch, and design hand-digitized stitch-by-stitch for clean registration,
              fabric-accurate density, and production-ready output — delivered fast.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact-us" className="cta-button group">
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Get a Free Quote
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="cta-shine" />
              </Link>
              <a href="#gallery" className="cta-secondary">
                View Our Work
              </a>
            </div>
          </div>

          {/* Hero stats */}
          <div className="mx-auto mt-14 grid max-w-2xl grid-cols-3 gap-px overflow-hidden" style={{ background: "#E5D2CC" }}>
            {HERO_STATS.map((s, i) => (
              <StatBlock key={s.label} value={s.value} label={s.label} delayMs={i * 100} />
            ))}
          </div>
        </div>
      </header>

      {/* ================================ SERVICES ================================ */}
      <section className="relative z-10 px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <div
            ref={servicesReveal.ref}
            className={`mx-auto max-w-2xl text-center transition-all duration-1000 ease-out ${
              servicesReveal.visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="section-eyebrow justify-center">
              <span className="section-eyebrow-num">01</span>
              <span className="section-eyebrow-line" />
              <span className="section-eyebrow-label">What We Offer</span>
            </div>
            <h2 className="section-heading mt-3">Digitizing Services</h2>
          </div>

          <div className="services-grid">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delayMs={i * 90}>
                <div className="service-card">
                  <div className="service-card-edge" />
                  <span className="service-index">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="service-title">{s.title}</h3>
                  <p className="service-body">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================ GALLERY ================================== */}
      <section id="gallery" className="relative z-10 px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div
            ref={galleryReveal.ref}
            className={`mx-auto max-w-2xl text-center transition-all duration-1000 ease-out ${
              galleryReveal.visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="section-eyebrow justify-center">
              <span className="section-eyebrow-num">02</span>
              <span className="section-eyebrow-line" />
              <span className="section-eyebrow-label">Portfolio</span>
            </div>
            <h2 className="section-heading mt-3">{GALLERY_IMAGES.length} Digitized Design Samples</h2>
            <p className="mt-4 text-[14.5px] font-light leading-relaxed text-[#7A6962]">
              A sample of logos, patches, and apparel designs we&apos;ve digitized for clients worldwide.
              Click any image for a closer look.
            </p>
          </div>

          <div className="gallery-grid">
            {visibleImages.map((img, i) => (
              <Reveal key={img.id} delayMs={(i % 12) * 50} className="gallery-cell">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(GALLERY_IMAGES.indexOf(img))}
                  className="gallery-frame"
                  aria-label={`Open ${img.alt}`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={400}
                    height={400}
                    className="gallery-image"
                  />
                  <div className="gallery-overlay">
                    <span className="gallery-zoom-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <circle cx="11" cy="11" r="7" stroke="white" strokeWidth="2" />
                        <path d="M21 21l-4.3-4.3" stroke="white" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </span>
                  </div>
                  <span className="gallery-index">{String(img.id).padStart(2, "0")}</span>
                </button>
              </Reveal>
            ))}
          </div>

          {hasMore && (
            <div className="mt-12 flex justify-center">
              <button onClick={() => setVisibleCount((c) => Math.min(c + 12, GALLERY_IMAGES.length))} className="load-more-button">
                Load More Designs
                <span className="load-more-count">
                  {visibleCount} / {GALLERY_IMAGES.length}
                </span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ================================ PROCESS ================================== */}
      <section className="relative z-10 px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <div
            ref={processReveal.ref}
            className={`mx-auto max-w-2xl text-center transition-all duration-1000 ease-out ${
              processReveal.visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="section-eyebrow justify-center">
              <span className="section-eyebrow-num">03</span>
              <span className="section-eyebrow-line" />
              <span className="section-eyebrow-label">How It Works</span>
            </div>
            <h2 className="section-heading mt-3">Our Process</h2>
          </div>

          <div className="process-grid">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.num} delayMs={i * 100}>
                <div className="process-card">
                  <div className="process-card-edge" />
                  <span className="process-number">{step.num}</span>
                  <h3 className="process-title">{step.title}</h3>
                  <p className="process-body">{step.body}</p>
                  {i < PROCESS_STEPS.length - 1 && <span className="process-connector" />}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================ FORMATS ================================== */}
      <section className="relative z-10 px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <div
            ref={formatsReveal.ref}
            className={`format-banner transition-all duration-1000 ease-out ${
              formatsReveal.visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="format-banner-edge" />
            <div className="relative z-10">
              <p className="format-banner-label">Every Format Supported</p>
              <div className="format-chip-row">
                {FORMATS.map((f) => (
                  <span key={f} className="format-chip-static">
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqSection items={EMBROIDERY_FAQS} sectionNum="04" />

      {/* ================================ CLOSING CTA ================================ */}
      <section className="relative z-10 px-6 pb-28 md:px-12 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <div className="closing-cta">
              <div className="closing-cta-edge" />
              <div className="relative z-10 text-center">
                <h3 className="closing-cta-title">Ready to digitize your design?</h3>
                <p className="closing-cta-body">
                  Send your artwork and get a free quote with turnaround time — usually within the hour.
                </p>
                <Link href="/contact-us" className="closing-cta-button group">
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Get Started Today
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
                      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="cta-shine" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Lightbox
        images={GALLERY_IMAGES}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />

      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@200;300;400;500;600;700;800;900&display=swap");

        body {
          font-family: "Inter", sans-serif;
        }

        /* ============================ MESH BACKGROUND ============================ */
        .mesh-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(90px);
          opacity: 0.2;
          will-change: transform;
        }
        .mesh-blob-1 {
          width: 560px;
          height: 560px;
          top: -200px;
          right: -140px;
          background: radial-gradient(circle, #c41e3a 0%, transparent 70%);
          animation: drift1 24s ease-in-out infinite;
        }
        .mesh-blob-2 {
          width: 460px;
          height: 460px;
          top: 50%;
          left: -140px;
          background: radial-gradient(circle, #7a1227 0%, transparent 70%);
          animation: drift2 28s ease-in-out infinite;
        }
        .mesh-blob-3 {
          width: 380px;
          height: 380px;
          bottom: -100px;
          right: 10%;
          background: radial-gradient(circle, #c9a24b 0%, transparent 70%);
          opacity: 0.12;
          animation: drift3 32s ease-in-out infinite;
        }
        @keyframes drift1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-40px, 50px) scale(1.1); }
        }
        @keyframes drift2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(50px, -30px) scale(1.08); }
        }
        @keyframes drift3 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-30px, -50px) scale(1.15); }
        }
        .grain-overlay {
          position: absolute;
          inset: 0;
          opacity: 0.025;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }
        .diag-slash {
          position: absolute;
          width: 2px;
          height: 140%;
          top: -20%;
          background: linear-gradient(to bottom, transparent, rgba(196, 30, 58, 0.07), transparent);
          transform: rotate(16deg);
        }
        .diag-slash-1 { left: 12%; }
        .diag-slash-2 { left: 88%; }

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
          line-height: 0.98;
          color: #1a1410;
        }
        .heading-thin {
          font-family: "Inter", sans-serif;
          font-weight: 200;
          letter-spacing: 0.1em;
          font-size: clamp(1.1rem, 2.6vw, 1.5rem);
          color: #4a3d38;
          margin-bottom: 4px;
        }
        .heading-bold {
          font-family: "Anton", sans-serif;
          font-weight: 400;
          letter-spacing: 0.002em;
          font-size: clamp(2.2rem, 5.6vw, 4.2rem);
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
        .cta-button {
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
        .cta-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 20px 38px -12px rgba(196, 30, 58, 0.65);
        }
        .cta-secondary {
          display: inline-flex;
          align-items: center;
          padding: 16px 28px;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: #1a1410;
          border-bottom: 2px solid #1a1410;
          text-decoration: none;
          transition: color 0.25s ease, border-color 0.25s ease;
        }
        .cta-secondary:hover {
          color: #c41e3a;
          border-color: #c41e3a;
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

        /* =============================== HERO STATS ================================ */
        .hero-stat {
          background: #fcfaf8;
          padding: 26px 16px;
          text-align: center;
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .hero-stat-number {
          font-family: "Anton", sans-serif;
          font-size: clamp(1.6rem, 3vw, 2.1rem);
          color: #1a1410;
        }
        .hero-stat-label {
          margin-top: 4px;
          font-size: 10.5px;
          font-weight: 300;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #9a8a83;
        }

        /* ================================ SECTION HEADS ============================== */
        .section-eyebrow {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .section-eyebrow-num {
          font-family: "Anton", sans-serif;
          font-size: 13px;
          color: #c41e3a;
          letter-spacing: 0.05em;
        }
        .section-eyebrow-line {
          width: 28px;
          height: 1.5px;
          background: #c41e3a;
        }
        .section-eyebrow-label {
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #9a8a83;
        }
        .section-heading {
          font-family: "Anton", sans-serif;
          font-weight: 400;
          font-size: clamp(1.7rem, 3.4vw, 2.4rem);
          letter-spacing: 0.002em;
          color: #1a1410;
          line-height: 1.15;
        }

        /* ================================ SERVICES ================================== */
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 18px;
          margin-top: 44px;
        }
        .service-card {
          position: relative;
          border: 1px solid #f0dcd6;
          background: linear-gradient(155deg, #ffffff 0%, #fff7f4 100%);
          padding: 28px;
          clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px));
        }
        .service-card-edge {
          position: absolute;
          top: 0;
          right: 0;
          width: 20px;
          height: 20px;
          background: linear-gradient(135deg, transparent 50%, rgba(196, 30, 58, 0.18) 50%);
        }
        .service-index {
          display: block;
          font-family: "Anton", sans-serif;
          font-size: 13px;
          color: #c41e3a;
          letter-spacing: 0.1em;
          margin-bottom: 14px;
        }
        .service-title {
          font-size: 17px;
          font-weight: 800;
          color: #1a1410;
          margin-bottom: 10px;
          letter-spacing: -0.01em;
        }
        .service-body {
          font-size: 13.5px;
          font-weight: 300;
          line-height: 1.65;
          color: #7a6962;
        }

        /* ================================= GALLERY =================================== */
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          margin-top: 44px;
        }
        @media (min-width: 640px) {
          .gallery-grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (min-width: 1024px) {
          .gallery-grid { grid-template-columns: repeat(4, 1fr); }
        }
        .gallery-cell {
          aspect-ratio: 1 / 1;
        }
        .gallery-frame {
          position: relative;
          display: block;
          width: 100%;
          height: 100%;
          padding: 0;
          border: 1px solid #f0dcd6;
          clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
          overflow: hidden;
          cursor: pointer;
          background: #ffffff;
        }
        .gallery-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .gallery-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(to top, rgba(26, 20, 16, 0.55), rgba(26, 20, 16, 0));
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .gallery-frame:hover .gallery-overlay {
          opacity: 1;
        }
        .gallery-zoom-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border: 1.5px solid rgba(255, 255, 255, 0.7);
          background: rgba(196, 30, 58, 0.3);
          clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
        }
        .gallery-index {
          position: absolute;
          top: 8px;
          left: 8px;
          font-family: "Anton", sans-serif;
          font-size: 11px;
          color: white;
          background: rgba(26, 20, 16, 0.55);
          padding: 3px 7px;
        }

        .load-more-button {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 15px 30px;
          font-size: 12.5px;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #1a1410;
          background: white;
          border: 1.5px solid #1a1410;
          clip-path: polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%);
          cursor: pointer;
          transition: background 0.25s ease, color 0.25s ease;
        }
        .load-more-button:hover {
          background: #1a1410;
          color: white;
        }
        .load-more-count {
          font-weight: 400;
          opacity: 0.6;
        }

        /* ================================= LIGHTBOX =================================== */
        .lightbox-overlay {
          position: fixed;
          inset: 0;
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(10, 7, 6, 0.92);
          backdrop-filter: blur(8px);
          padding: 20px;
          animation: fade-in 0.25s ease;
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .lightbox-frame {
          position: relative;
          max-width: min(640px, 86vw);
          max-height: 80vh;
          border: 2px solid rgba(255, 255, 255, 0.15);
        }
        .lightbox-image {
          width: 100%;
          height: 100%;
          max-height: 80vh;
          object-fit: contain;
          display: block;
        }
        .lightbox-counter {
          position: absolute;
          bottom: 12px;
          right: 12px;
          font-family: "Anton", sans-serif;
          font-size: 12px;
          color: white;
          background: rgba(196, 30, 58, 0.7);
          padding: 4px 10px;
        }
        .lightbox-close {
          position: absolute;
          top: 24px;
          right: 24px;
          width: 42px;
          height: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.2);
          cursor: pointer;
          transition: background 0.2s ease;
        }
        .lightbox-close:hover {
          background: rgba(196, 30, 58, 0.4);
        }
        .lightbox-nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.2);
          cursor: pointer;
          transition: background 0.2s ease;
        }
        .lightbox-nav:hover {
          background: rgba(196, 30, 58, 0.4);
        }
        .lightbox-nav-prev { left: 18px; }
        .lightbox-nav-next { right: 18px; }
        @media (max-width: 640px) {
          .lightbox-nav { width: 38px; height: 38px; }
          .lightbox-nav-prev { left: 6px; }
          .lightbox-nav-next { right: 6px; }
        }

        /* ================================= PROCESS ==================================== */
        .process-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 18px;
          margin-top: 44px;
        }
        .process-card {
          position: relative;
          border: 1px solid #f0dcd6;
          background: rgba(255, 255, 255, 0.65);
          padding: 26px;
          clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px));
        }
        .process-card-edge {
          position: absolute;
          top: 0;
          right: 0;
          width: 16px;
          height: 16px;
          background: linear-gradient(135deg, transparent 50%, rgba(196, 30, 58, 0.18) 50%);
        }
        .process-number {
          display: block;
          font-family: "Anton", sans-serif;
          font-size: 28px;
          color: #f0d4d4;
          -webkit-text-stroke: 1px #c41e3a;
          margin-bottom: 12px;
        }
        .process-title {
          font-size: 15.5px;
          font-weight: 800;
          color: #1a1410;
          margin-bottom: 8px;
        }
        .process-body {
          font-size: 13px;
          font-weight: 300;
          line-height: 1.6;
          color: #7a6962;
        }

        /* ================================= FORMATS ==================================== */
        .format-banner {
          position: relative;
          padding: 38px 36px;
          background: linear-gradient(135deg, #1a1410 0%, #2a1c18 100%);
          clip-path: polygon(0 22px, 22px 0, 100% 0, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0 100%);
          overflow: hidden;
        }
        .format-banner-edge {
          position: absolute;
          inset: 0;
          pointer-events: none;
          clip-path: polygon(0 22px, 22px 0, 100% 0, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0 100%);
          background: linear-gradient(135deg, rgba(196, 30, 58, 0.5), transparent 40%, transparent 60%, rgba(201, 162, 75, 0.4));
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          padding: 1.5px;
          -webkit-mask-composite: xor;
          mask-composite: exclude;
        }
        .format-banner-label {
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #c9a24b;
          margin-bottom: 18px;
          text-align: center;
        }
        .format-chip-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 10px;
        }
        .format-chip-static {
          padding: 9px 18px;
          font-size: 12.5px;
          font-weight: 700;
          letter-spacing: 0.04em;
          color: white;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.18);
          clip-path: polygon(7px 0, 100% 0, calc(100% - 7px) 100%, 0 100%);
        }

        /* ================================ CLOSING CTA ================================= */
        .closing-cta {
          position: relative;
          padding: 50px 36px;
          background: linear-gradient(135deg, #1a1410 0%, #2a1c18 100%);
          clip-path: polygon(0 26px, 26px 0, 100% 0, 100% calc(100% - 26px), calc(100% - 26px) 100%, 0 100%);
          overflow: hidden;
        }
        .closing-cta-edge {
          position: absolute;
          inset: 0;
          pointer-events: none;
          clip-path: polygon(0 26px, 26px 0, 100% 0, 100% calc(100% - 26px), calc(100% - 26px) 100%, 0 100%);
          background: linear-gradient(135deg, rgba(196, 30, 58, 0.6), transparent 40%, transparent 60%, rgba(201, 162, 75, 0.5));
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          padding: 1.5px;
          -webkit-mask-composite: xor;
          mask-composite: exclude;
        }
        .closing-cta-title {
          font-family: "Anton", sans-serif;
          font-weight: 400;
          font-size: clamp(1.5rem, 3vw, 2rem);
          color: white;
          margin-bottom: 12px;
          line-height: 1.2;
        }
        .closing-cta-body {
          font-size: 14.5px;
          font-weight: 300;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.7);
          margin-bottom: 28px;
          max-width: 480px;
          margin-left: auto;
          margin-right: auto;
        }
        .closing-cta-button {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          clip-path: polygon(14px 0, 100% 0, calc(100% - 14px) 100%, 0 100%);
          background: linear-gradient(135deg, #c41e3a 0%, #a01830 100%);
          padding: 16px 34px;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: white;
          text-decoration: none;
          box-shadow: 0 14px 30px -12px rgba(196, 30, 58, 0.55);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .closing-cta-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 20px 38px -12px rgba(196, 30, 58, 0.65);
        }

        @media (prefers-reduced-motion: reduce) {
          .mesh-blob,
          .eyebrow-dot,
          .heading-bold {
            animation: none !important;
          }
          .cta-button,
          .closing-cta-button,
          .gallery-overlay,
          .faq-icon {
            transition: none !important;
          }
        }
      `}</style>
    </main>
  );
}