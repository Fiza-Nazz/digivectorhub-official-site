"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SITE_STATS } from "@/lib/site-data";
import { PRICING_NOTES } from "@/lib/faqs";

/* ============================================================================
   PRICING DATA
============================================================================ */

const EMBROIDERY_TIERS = [
  {
    id: "starter",
    label: "Starter",
    badge: null,
    stitchRange: "Up to 1,000 Stitches",
    price: "$1",
    unit: "per 1,000 stitches",
    description: "Ideal for very small logos, monograms, and simple single-color designs.",
    examples: ["Small monograms", "Basic text logos", "Simple icons under 2\""],
    delivery: "24h",
    revisions: "Free until approved",
    highlight: false,
  },
  {
    id: "left-chest",
    label: "Left Chest / Hat Logo",
    badge: "Most Popular",
    stitchRange: "5,000 – 8,000 Stitches",
    price: "$10",
    unit: "flat rate",
    description: "Perfect for standard left-chest polo logos, hat fronts, and small cap designs — simple to moderately detailed.",
    examples: ["Left-chest polo logo", "Cap / hat front logo", "Name badge design", "Simple team crest"],
    delivery: "24h",
    revisions: "Free until approved",
    highlight: true,
  },
  {
    id: "jacket-simple",
    label: "Jacket / Bag Logo — Simple",
    badge: null,
    stitchRange: "8\" × 8\" design area",
    price: "$15",
    unit: "flat rate",
    description: "Standard back-of-jacket or bag logos with clean lines and moderate color count.",
    examples: ["Back jacket logo", "Bag / backpack logo", "Uniform back design", "Simple team name + crest"],
    delivery: "24h",
    revisions: "Free until approved",
    highlight: false,
  },
  {
    id: "jacket-complex",
    label: "Jacket / Bag Logo — Complex",
    badge: "Premium",
    stitchRange: "8\" × 8\" and above",
    price: "$15+",
    unit: "custom quote",
    description: "Highly detailed, multi-color, or large-area designs with gradients, fine lettering, or photorealistic elements.",
    examples: ["Detailed mascot logos", "Multi-color crests", "Photo-stitch portraits", "Large sleeve / full-back designs"],
    delivery: "24–48h",
    revisions: "Free until approved",
    highlight: false,
  },
];

const VECTOR_TIERS = [
  {
    id: "vector-simple",
    label: "Simple Logo",
    badge: null,
    complexity: "Low Complexity",
    price: "$10",
    unit: "flat rate",
    description: "Clean, straightforward logos with minimal shapes, solid fills, and basic typography.",
    examples: ["Wordmark logos", "Basic icon + text", "Single-color marks", "Simple geometric logos"],
    formats: "AI, EPS, SVG, PDF",
    delivery: "24h",
    highlight: false,
  },
  {
    id: "vector-medium",
    label: "Medium Logo",
    badge: "Most Requested",
    complexity: "Moderate Complexity",
    price: "$15 – $20",
    unit: "flat rate",
    description: "Multi-element logos with layered shapes, color separations, and moderate detail — the most common request.",
    examples: ["Brand logos with icons", "Multi-color team logos", "Badge / seal designs", "Illustrated marks"],
    formats: "AI, EPS, SVG, PDF, CDR",
    delivery: "24h",
    highlight: true,
  },
  {
    id: "vector-complex",
    label: "Complex Artwork",
    badge: "Advanced",
    complexity: "High Complexity",
    price: "$25 – $35",
    unit: "flat rate",
    description: "Highly detailed illustrations, intricate hand-drawn recreations, or logos requiring extensive path work and color accuracy.",
    examples: ["Detailed mascot illustrations", "Vintage / retro badge artwork", "Coat of arms / crests", "Photo-to-vector recreation"],
    formats: "AI, EPS, SVG, PDF, CDR, DXF",
    delivery: "24–48h",
    highlight: false,
  },
];

const TRUST_POINTS = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      </svg>
    ),
    title: "No Hidden Fees",
    body: "Price quoted is price paid. No surprises at checkout.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
    title: "Fast Turnaround",
    body: `Most orders delivered within ${SITE_STATS.turnaroundHours} hours.`,
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
    title: "Revisions Included",
    body: "Every order includes revisions until you're fully satisfied.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M8 12h8M12 8v8m9-4a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
    title: "Custom Quotes Available",
    body: "Complex or bulk orders? Chat with us for a tailored price.",
  },
];

/* ============================================================================
   HOOKS
============================================================================ */

function useReveal<T extends HTMLElement = HTMLDivElement>(threshold = 0.1) {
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
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"
      } ${className}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}

/* ============================================================================
   PRICING CARD
============================================================================ */

function PricingCard({
  label,
  badge,
  price,
  unit,
  description,
  examples,
  delivery,
  revisions,
  highlight,
  meta,
}: {
  label: string;
  badge: string | null;
  price: string;
  unit: string;
  description: string;
  examples: string[];
  delivery: string;
  revisions: string;
  highlight: boolean;
  meta: string;
}) {
  return (
    <div className={`pricing-card ${highlight ? "pricing-card-highlight" : ""}`}>
      {highlight && <div className="pricing-card-glow" />}
      <div className="pricing-card-top-edge" />

      <div className="relative z-10">
        {badge && (
          <span className={`pricing-badge ${highlight ? "pricing-badge-highlight" : ""}`}>
            {badge}
          </span>
        )}

        <p className="pricing-meta-label">{meta}</p>
        <h3 className="pricing-card-title">{label}</h3>
        <p className="pricing-description">{description}</p>

        <div className="pricing-price-row">
          <span className="pricing-price">{price}</span>
          <span className="pricing-unit">{unit}</span>
        </div>

        <div className="pricing-divider" />

        <ul className="pricing-examples">
          {examples.map((ex) => (
            <li key={ex} className="pricing-example-item">
              <span className="pricing-check">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                  <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {ex}
            </li>
          ))}
        </ul>

        <div className="pricing-footer">
          <span className="pricing-footer-item">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
              <path d="M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            {delivery}
          </span>
          <span className="pricing-footer-sep" />
          <span className="pricing-footer-item">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            {revisions}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   VECTOR PRICING CARD
============================================================================ */

function VectorCard({
  label,
  badge,
  price,
  unit,
  complexity,
  description,
  examples,
  formats,
  delivery,
  highlight,
}: {
  label: string;
  badge: string | null;
  price: string;
  unit: string;
  complexity: string;
  description: string;
  examples: string[];
  formats: string;
  delivery: string;
  highlight: boolean;
}) {
  return (
    <div className={`pricing-card ${highlight ? "pricing-card-highlight" : ""}`}>
      {highlight && <div className="pricing-card-glow" />}
      <div className="pricing-card-top-edge" />

      <div className="relative z-10">
        {badge && (
          <span className={`pricing-badge ${highlight ? "pricing-badge-highlight" : ""}`}>
            {badge}
          </span>
        )}

        <p className="pricing-meta-label">{complexity}</p>
        <h3 className="pricing-card-title">{label}</h3>
        <p className="pricing-description">{description}</p>

        <div className="pricing-price-row">
          <span className="pricing-price">{price}</span>
          <span className="pricing-unit">{unit}</span>
        </div>

        <div className="pricing-divider" />

        <ul className="pricing-examples">
          {examples.map((ex) => (
            <li key={ex} className="pricing-example-item">
              <span className="pricing-check">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                  <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {ex}
            </li>
          ))}
        </ul>

        <div className="pricing-footer">
          <span className="pricing-footer-item">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
              <path d="M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            {delivery}
          </span>
          <span className="pricing-footer-sep" />
          <span className="pricing-footer-item formats-text">{formats}</span>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   MAIN COMPONENT
============================================================================ */

export default function PricingPage() {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<"embroidery" | "vector">("embroidery");

  useEffect(() => setMounted(true), []);

  const heroReveal = useReveal<HTMLDivElement>(0.05);
  const tabReveal = useReveal<HTMLDivElement>(0.05);
  const trustReveal = useReveal<HTMLDivElement>();
  const notesReveal = useReveal<HTMLDivElement>();

  const digitizedStat = useCountUp(SITE_STATS.designsDelivered, 1600, mounted);
  const clientsStat = useCountUp(SITE_STATS.happyClients, 1400, mounted);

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
      <header className="relative z-10 px-6 pb-14 pt-32 md:px-12 lg:px-20">
        <div
          ref={heroReveal.ref}
          className={`mx-auto max-w-3xl text-center transition-all duration-1000 ease-out ${
            heroReveal.visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <span className="eyebrow-badge">
            <span className="eyebrow-dot" />
            Transparent Pricing
          </span>

          <h1 className="hero-heading mt-6">
            <span className="heading-thin block">SIMPLE,</span>
            <span className="heading-bold block">HONEST PRICING</span>
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-[15px] font-light leading-relaxed text-[#7A6962]">
            No hidden fees. No surprise quotes. Every price below is what you pay —
            based on design complexity and stitch count, not guesswork.
          </p>

          {/* Stat strip */}
          <div
            className={`mx-auto mt-12 grid max-w-sm grid-cols-2 gap-px overflow-hidden transition-all duration-1000 ease-out delay-200 ${
              mounted ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
            style={{ background: "#E5D2CC" }}
          >
            <div className="stat-block">
              <p className="stat-number">{digitizedStat.toLocaleString()}+</p>
              <p className="stat-label">Designs Delivered</p>
            </div>
            <div className="stat-block">
              <p className="stat-number">{clientsStat}+</p>
              <p className="stat-label">Happy Clients</p>
            </div>
          </div>
        </div>
      </header>

      {/* ================================== PRICING TABS ================================== */}
      <section className="relative z-10 px-6 pb-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          {/* Tab switcher */}
          <div
            ref={tabReveal.ref}
            className={`flex justify-center transition-all duration-1000 ease-out ${
              tabReveal.visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            <div className="tab-switcher">
              <button
                type="button"
                onClick={() => setActiveTab("embroidery")}
                className={`tab-btn ${activeTab === "embroidery" ? "tab-btn-active" : ""}`}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
                  <path d="M8 12c0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
                Embroidery Digitizing
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("vector")}
                className={`tab-btn ${activeTab === "vector" ? "tab-btn-active" : ""}`}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L2 7l10 5 10-5-10-5ZM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Vector Art
              </button>
            </div>
          </div>

          {/* -------- EMBROIDERY DIGITIZING PRICING -------- */}
          {activeTab === "embroidery" && (
            <div className="mt-12">
              <Reveal className="text-center mb-10">
                <div className="section-eyebrow justify-center">
                  <span className="section-eyebrow-num">01</span>
                  <span className="section-eyebrow-line" />
                  <span className="section-eyebrow-label">Embroidery Digitizing</span>
                </div>
                <h2 className="section-heading mt-3">Priced by Size & Complexity</h2>
                <p className="mx-auto mt-3 max-w-lg text-[13.5px] font-light leading-relaxed text-[#7A6962]">
                  All embroidery pricing is based on final stitch count. The table below gives
                  you a clear starting point — final price is confirmed before we begin.
                </p>
              </Reveal>

              {/* Per-stitch reference table */}
              <Reveal delayMs={100} className="mb-12">
                <div className="stitch-table-wrap">
                  <div className="stitch-table-header">
                    <span className="stitch-table-title">Per-Stitch Reference</span>
                    <span className="stitch-table-sub">Base rate: $1.00 per 1,000 stitches</span>
                  </div>
                  <div className="stitch-table">
                    <div className="stitch-row stitch-row-head">
                      <span>Stitch Count</span>
                      <span>Approx. Size</span>
                      <span>Est. Price</span>
                    </div>
                    {[
                      { count: "1,000", size: "Monogram / tiny icon", price: "$1.00" },
                      { count: "3,000", size: "Small text / simple logo", price: "$3.00" },
                      { count: "5,000–8,000", size: "Left chest / hat logo", price: "$5–$8 (min. $10)" },
                      { count: "10,000–15,000", size: "Medium logo / simple jacket", price: "$15" },
                      { count: "15,000+", size: "Complex / large jacket back", price: "$15+ (custom)" },
                    ].map((row, i) => (
                      <div key={i} className="stitch-row">
                        <span className="stitch-cell-count">{row.count}</span>
                        <span className="stitch-cell-size">{row.size}</span>
                        <span className="stitch-cell-price">{row.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Pricing cards */}
              <div className="pricing-grid">
                {EMBROIDERY_TIERS.map((tier, i) => (
                  <Reveal key={tier.id} delayMs={i * 90}>
                    <PricingCard
                      label={tier.label}
                      badge={tier.badge}
                      price={tier.price}
                      unit={tier.unit}
                      description={tier.description}
                      examples={tier.examples}
                      delivery={tier.delivery}
                      revisions={tier.revisions}
                      highlight={tier.highlight}
                      meta={tier.stitchRange}
                    />
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          {/* -------- VECTOR ART PRICING -------- */}
          {activeTab === "vector" && (
            <div className="mt-12">
              <Reveal className="text-center mb-10">
                <div className="section-eyebrow justify-center">
                  <span className="section-eyebrow-num">02</span>
                  <span className="section-eyebrow-line" />
                  <span className="section-eyebrow-label">Vector Art Conversion</span>
                </div>
                <h2 className="section-heading mt-3">Priced by Design Complexity</h2>
                <p className="mx-auto mt-3 max-w-lg text-[13.5px] font-light leading-relaxed text-[#7A6962]">
                  Vector pricing is based on path complexity and color count. All files
                  are hand-traced — never auto-converted — for clean, production-ready output.
                </p>
              </Reveal>

              <div className="pricing-grid pricing-grid-3">
                {VECTOR_TIERS.map((tier, i) => (
                  <Reveal key={tier.id} delayMs={i * 90}>
                    <VectorCard
                      label={tier.label}
                      badge={tier.badge}
                      price={tier.price}
                      unit={tier.unit}
                      complexity={tier.complexity}
                      description={tier.description}
                      examples={tier.examples}
                      formats={tier.formats}
                      delivery={tier.delivery}
                      highlight={tier.highlight}
                    />
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ================================== TRUST POINTS ================================== */}
      <section className="relative z-10 px-6 py-16 md:px-12 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <div
            ref={trustReveal.ref}
            className={`trust-strip transition-all duration-1000 ease-out ${
              trustReveal.visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="trust-strip-edge" />
            <div className="relative z-10 grid grid-cols-2 gap-8 md:grid-cols-4">
              {TRUST_POINTS.map((tp, i) => (
                <div key={tp.title} className={`trust-item transition-all duration-700 ease-out delay-${i * 100} ${
                  trustReveal.visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                }`}>
                  <div className="trust-icon">{tp.icon}</div>
                  <h4 className="trust-title">{tp.title}</h4>
                  <p className="trust-body">{tp.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================== CUSTOM QUOTE BANNER ================================== */}
      <section className="relative z-10 px-6 py-10 md:px-12 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <div className="custom-quote-banner">
              <div className="custom-quote-banner-edge" />
              <div className="relative z-10 flex flex-col items-center justify-between gap-6 md:flex-row">
                <div>
                  <p className="custom-quote-eyebrow">Bulk or Complex Order?</p>
                  <h3 className="custom-quote-title">
                    Not Sure What Category You&apos;re In?
                  </h3>
                  <p className="custom-quote-body">
                    Send your design and our team will review it, confirm the complexity tier,
                    and give you an exact price before any work begins.
                  </p>
                </div>
                <Link href="/contact-us" className="cta-button group flex-shrink-0">
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Chat With Us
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

      {/* ================================== PRICING NOTES ================================== */}
      <section className="relative z-10 px-6 py-16 pb-28 md:px-12 lg:px-20">
        <div className="mx-auto max-w-3xl">
          <div
            ref={notesReveal.ref}
            className={`transition-all duration-1000 ease-out ${
              notesReveal.visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="section-eyebrow">
              <span className="section-eyebrow-num">Note</span>
              <span className="section-eyebrow-line" />
              <span className="section-eyebrow-label">Before You Order</span>
            </div>
            <h2 className="section-heading mt-3">Good to Know</h2>
          </div>

          <div className="notes-list mt-8">
            {PRICING_NOTES.map((note, i) => (
              <Reveal key={i} delayMs={i * 80}>
                <div className="note-item">
                  <span className="note-index">{String(i + 1).padStart(2, "0")}</span>
                  <p className="note-text">{note}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@200;300;400;500;600;700;800;900&display=swap");

        body { font-family: "Inter", sans-serif; }

        /* ============================ MESH BACKGROUND ============================ */
        .mesh-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(90px);
          opacity: 0.18;
          will-change: transform;
        }
        .mesh-blob-1 {
          width: 520px; height: 520px;
          top: -180px; right: -120px;
          background: radial-gradient(circle, #c41e3a 0%, transparent 70%);
          animation: drift1 24s ease-in-out infinite;
        }
        .mesh-blob-2 {
          width: 440px; height: 440px;
          bottom: -120px; left: -100px;
          background: radial-gradient(circle, #7a1227 0%, transparent 70%);
          animation: drift2 28s ease-in-out infinite;
        }
        .mesh-blob-3 {
          width: 360px; height: 360px;
          top: 45%; left: 50%;
          background: radial-gradient(circle, #c9a24b 0%, transparent 70%);
          opacity: 0.1;
          animation: drift3 32s ease-in-out infinite;
        }
        @keyframes drift1 {
          0%, 100% { transform: translate(0,0) scale(1); }
          50% { transform: translate(-40px,50px) scale(1.1); }
        }
        @keyframes drift2 {
          0%, 100% { transform: translate(0,0) scale(1); }
          50% { transform: translate(50px,-30px) scale(1.08); }
        }
        @keyframes drift3 {
          0%, 100% { transform: translate(-50%,0) scale(1); }
          50% { transform: translate(-50%,-60px) scale(1.15); }
        }
        .grain-overlay {
          position: absolute; inset: 0; opacity: 0.025;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }
        .diag-slash {
          position: absolute; width: 2px; height: 140%; top: -20%;
          background: linear-gradient(to bottom, transparent, rgba(196,30,58,0.06), transparent);
          transform: rotate(16deg);
        }
        .diag-slash-1 { left: 14%; }
        .diag-slash-2 { left: 86%; }

        /* ================================ EYEBROW ================================ */
        .eyebrow-badge {
          display: inline-flex; align-items: center; gap: 8px;
          clip-path: polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%);
          border: 1px solid rgba(196,30,58,0.3);
          background: linear-gradient(135deg, rgba(196,30,58,0.08), rgba(201,162,75,0.06));
          padding: 9px 22px; font-size: 11px; font-weight: 800;
          letter-spacing: 0.2em; text-transform: uppercase; color: #c41e3a;
          box-shadow: 0 2px 12px -4px rgba(196,30,58,0.25);
        }
        .eyebrow-dot {
          width: 6px; height: 6px; background: #c41e3a;
          animation: pulse-dot 1.8s ease-in-out infinite;
        }
        @keyframes pulse-dot {
          0%, 100% { opacity:1; box-shadow: 0 0 0 0 rgba(196,30,58,0.5); }
          50% { opacity:0.6; box-shadow: 0 0 0 5px rgba(196,30,58,0); }
        }

        /* ================================== HERO ================================= */
        .hero-heading { line-height: 0.96; }
        .heading-thin {
          font-family: "Inter", sans-serif; font-weight: 200;
          letter-spacing: 0.1em; font-size: clamp(1.2rem,2.8vw,1.7rem); color: #4a3d38;
        }
        .heading-bold {
          font-family: "Anton", sans-serif; font-weight: 400;
          letter-spacing: 0.005em; font-size: clamp(2.6rem,6vw,4.2rem);
          background: linear-gradient(100deg, #c41e3a 10%, #7a1227 55%, #c41e3a 90%);
          background-size: 200% auto; -webkit-background-clip: text;
          background-clip: text; color: transparent;
          animation: shine-text 7s linear infinite;
        }
        @keyframes shine-text { to { background-position: 200% center; } }

        /* ================================ STAT STRIP ============================= */
        .stat-block { background: #fcfaf8; padding: 22px 16px; text-align: center; }
        .stat-number {
          font-family: "Anton", sans-serif;
          font-size: clamp(1.5rem,2.6vw,1.9rem); color: #1a1410;
        }
        .stat-label {
          margin-top: 3px; font-size: 10px; font-weight: 300;
          letter-spacing: 0.1em; text-transform: uppercase; color: #9a8a83;
        }

        /* ============================== TAB SWITCHER ============================== */
        .tab-switcher {
          display: inline-flex;
          border: 1.5px solid #ede0db;
          clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
          overflow: hidden;
        }
        .tab-btn {
          display: flex; align-items: center; gap: 8px;
          padding: 13px 26px; font-size: 13px; font-weight: 700;
          letter-spacing: 0.02em; color: #9a8a83;
          background: white; border: none; cursor: pointer;
          transition: background 0.25s ease, color 0.25s ease;
        }
        .tab-btn-active {
          background: linear-gradient(135deg, #c41e3a, #a01830);
          color: white;
        }

        /* ============================== SECTION HEADS ============================ */
        .section-eyebrow { display: flex; align-items: center; gap: 12px; }
        .section-eyebrow-num {
          font-family: "Anton", sans-serif; font-size: 13px;
          color: #c41e3a; letter-spacing: 0.05em;
        }
        .section-eyebrow-line { width: 28px; height: 1.5px; background: #c41e3a; }
        .section-eyebrow-label {
          font-size: 10.5px; font-weight: 800; letter-spacing: 0.18em;
          text-transform: uppercase; color: #9a8a83;
        }
        .section-heading {
          font-family: "Anton", sans-serif; font-weight: 400;
          font-size: clamp(1.6rem,3.2vw,2.2rem);
          letter-spacing: 0.002em; color: #1a1410; line-height: 1.15;
        }

        /* ============================== STITCH TABLE ============================= */
        .stitch-table-wrap {
          border: 1px solid #f0dcd6;
          clip-path: polygon(0 16px, 16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%);
          overflow: hidden;
        }
        .stitch-table-header {
          display: flex; flex-wrap: wrap; align-items: center;
          justify-content: space-between; gap: 8px;
          padding: 18px 24px;
          background: linear-gradient(135deg, #1a1410, #2a1c18);
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        .stitch-table-title {
          font-size: 13px; font-weight: 800; letter-spacing: 0.1em;
          text-transform: uppercase; color: white;
        }
        .stitch-table-sub {
          font-size: 12px; font-weight: 300; color: #c9a24b;
        }
        .stitch-table { background: rgba(255,255,255,0.6); }
        .stitch-row {
          display: grid; grid-template-columns: 1.2fr 2fr 1fr;
          gap: 12px; padding: 14px 24px;
          border-bottom: 1px solid #f3e4df;
          font-size: 13.5px; align-items: center;
        }
        .stitch-row:last-child { border-bottom: none; }
        .stitch-row:nth-child(even) { background: rgba(255,247,244,0.5); }
        .stitch-row-head {
          background: rgba(252,250,248,0.9) !important;
          font-size: 10px; font-weight: 800; letter-spacing: 0.12em;
          text-transform: uppercase; color: #9a8a83; padding: 10px 24px;
          border-bottom: 1px solid #f0dcd6;
        }
        .stitch-cell-count { font-weight: 700; color: #1a1410; }
        .stitch-cell-size { font-weight: 300; color: #7a6962; }
        .stitch-cell-price {
          font-family: "Anton", sans-serif; font-size: 16px;
          color: #c41e3a; letter-spacing: 0.02em;
        }

        /* ============================== PRICING GRID ============================ */
        .pricing-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 18px;
        }
        .pricing-grid-3 {
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
        }

        /* ============================== PRICING CARD ============================ */
        .pricing-card {
          position: relative;
          border: 1.5px solid #f0dcd6;
          background: rgba(255, 255, 255, 0.85);
          clip-path: polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 22px 100%, 0 calc(100% - 22px));
          padding: 28px;
          backdrop-filter: blur(10px);
          box-shadow: 0 20px 44px -24px rgba(26,20,16,0.2);
          transition: box-shadow 0.3s ease;
          height: 100%;
        }
        .pricing-card-highlight {
          border-color: #c41e3a;
          background: rgba(255,252,252,0.95);
          box-shadow: 0 28px 56px -24px rgba(196,30,58,0.3);
        }
        .pricing-card-glow {
          position: absolute; inset: 0; pointer-events: none;
          clip-path: polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 22px 100%, 0 calc(100% - 22px));
          background: linear-gradient(135deg, rgba(196,30,58,0.12), transparent 50%);
        }
        .pricing-card-top-edge {
          position: absolute; top: 0; right: 0;
          width: 22px; height: 22px;
          background: linear-gradient(135deg, transparent 50%, rgba(196,30,58,0.18) 50%);
        }
        .pricing-badge {
          display: inline-block; margin-bottom: 14px;
          font-size: 9.5px; font-weight: 800; letter-spacing: 0.14em;
          text-transform: uppercase; padding: 5px 12px;
          background: rgba(196,30,58,0.1); color: #c41e3a;
          clip-path: polygon(6px 0, 100% 0, calc(100% - 6px) 100%, 0 100%);
        }
        .pricing-badge-highlight {
          background: linear-gradient(135deg, #c41e3a, #a01830);
          color: white;
        }
        .pricing-meta-label {
          font-size: 10px; font-weight: 700; letter-spacing: 0.14em;
          text-transform: uppercase; color: #c9a24b; margin-bottom: 6px;
        }
        .pricing-card-title {
          font-size: 17px; font-weight: 800; color: #1a1410;
          margin-bottom: 8px; letter-spacing: -0.01em; line-height: 1.3;
        }
        .pricing-description {
          font-size: 13px; font-weight: 300; line-height: 1.6;
          color: #7a6962; margin-bottom: 18px;
        }
        .pricing-price-row {
          display: flex; align-items: baseline; gap: 8px; margin-bottom: 18px;
        }
        .pricing-price {
          font-family: "Anton", sans-serif; font-size: 2.4rem;
          color: #c41e3a; line-height: 1;
        }
        .pricing-unit {
          font-size: 12px; font-weight: 400; color: #9a8a83;
        }
        .pricing-divider {
          height: 1px; background: #f0dcd6; margin-bottom: 16px;
        }
        .pricing-examples {
          display: flex; flex-direction: column; gap: 8px; margin-bottom: 18px;
          list-style: none; padding: 0;
        }
        .pricing-example-item {
          display: flex; align-items: flex-start; gap: 8px;
          font-size: 13px; font-weight: 400; color: #5a4c47;
        }
        .pricing-check {
          flex-shrink: 0; width: 18px; height: 18px;
          display: flex; align-items: center; justify-content: center;
          background: rgba(196,30,58,0.1); color: #c41e3a;
          clip-path: polygon(4px 0, 100% 0, calc(100% - 4px) 100%, 0 100%);
          margin-top: 2px;
        }
        .pricing-footer {
          display: flex; align-items: center; gap: 10px;
          padding-top: 14px; border-top: 1px dashed #e3c2bd;
        }
        .pricing-footer-item {
          display: flex; align-items: center; gap: 5px;
          font-size: 11.5px; font-weight: 600; color: #9a8a83;
        }
        .pricing-footer-sep {
          width: 4px; height: 4px; background: #e3c2bd; transform: rotate(45deg);
        }
        .formats-text { font-size: 10.5px; }

        /* ============================== TRUST STRIP ============================ */
        .trust-strip {
          position: relative; padding: 40px 36px;
          background: linear-gradient(135deg, #1a1410, #2a1c18);
          clip-path: polygon(0 22px, 22px 0, 100% 0, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0 100%);
        }
        .trust-strip-edge {
          position: absolute; inset: 0; pointer-events: none;
          clip-path: polygon(0 22px, 22px 0, 100% 0, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0 100%);
          background: linear-gradient(135deg, rgba(196,30,58,0.4), transparent 35%, transparent 65%, rgba(201,162,75,0.3));
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          padding: 1.5px;
          -webkit-mask-composite: xor;
          mask-composite: exclude;
        }
        .trust-item { display: flex; flex-direction: column; gap: 8px; }
        .trust-icon {
          width: 40px; height: 40px; display: flex; align-items: center; justify-content: center;
          color: #c9a24b; background: rgba(201,162,75,0.12);
          clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
        }
        .trust-title {
          font-size: 14.5px; font-weight: 800; color: white;
        }
        .trust-body { font-size: 12.5px; font-weight: 300; line-height: 1.5; color: rgba(255,255,255,0.6); }

        /* ============================ CUSTOM QUOTE BANNER ========================= */
        .custom-quote-banner {
          position: relative; padding: 32px 36px;
          border: 1.5px solid #f0dcd6;
          background: rgba(255,255,255,0.7); backdrop-filter: blur(12px);
          clip-path: polygon(0 18px, 18px 0, 100% 0, 100% calc(100% - 18px), calc(100% - 18px) 100%, 0 100%);
          box-shadow: 0 20px 44px -24px rgba(26,20,16,0.15);
        }
        .custom-quote-banner-edge {
          position: absolute; inset: 0; pointer-events: none;
          clip-path: polygon(0 18px, 18px 0, 100% 0, 100% calc(100% - 18px), calc(100% - 18px) 100%, 0 100%);
          background: linear-gradient(135deg, rgba(196,30,58,0.35), transparent 30%);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          padding: 1.5px;
          -webkit-mask-composite: xor;
          mask-composite: exclude;
        }
        .custom-quote-eyebrow {
          font-size: 10px; font-weight: 800; letter-spacing: 0.16em;
          text-transform: uppercase; color: #c9a24b; margin-bottom: 6px;
        }
        .custom-quote-title {
          font-family: "Anton", sans-serif; font-size: clamp(1.2rem,2.4vw,1.6rem);
          color: #1a1410; margin-bottom: 8px; line-height: 1.2;
        }
        .custom-quote-body {
          font-size: 13.5px; font-weight: 300; line-height: 1.6; color: #7a6962;
          max-width: 520px;
        }

        /* ================================ CTA ================================== */
        .cta-button {
          position: relative; display: inline-flex; align-items: center;
          justify-content: center; overflow: hidden;
          clip-path: polygon(14px 0, 100% 0, calc(100% - 14px) 100%, 0 100%);
          background: linear-gradient(135deg, #c41e3a 0%, #a01830 100%);
          padding: 15px 28px; font-size: 13px; font-weight: 800;
          letter-spacing: 0.06em; text-transform: uppercase; color: white;
          text-decoration: none; box-shadow: 0 14px 28px -12px rgba(196,30,58,0.5);
          transition: transform 0.25s ease, box-shadow 0.25s ease; white-space: nowrap;
        }
        .cta-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 20px 36px -12px rgba(196,30,58,0.62);
        }
        .cta-shine {
          position: absolute; top: 0; left: -120%; width: 60%; height: 100%;
          background: linear-gradient(120deg, transparent, rgba(255,255,255,0.35), transparent);
          transform: skewX(-20deg); transition: left 0.7s ease;
        }
        .cta-button:hover .cta-shine { left: 130%; }

        /* ============================== NOTES SECTION ============================ */
        .notes-list { display: flex; flex-direction: column; gap: 12px; }
        .note-item {
          display: flex; gap: 16px; align-items: flex-start;
          padding: 18px 20px;
          border: 1px solid #f0dcd6;
          background: rgba(255,255,255,0.55);
          clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
        }
        .note-index {
          font-family: "Anton", sans-serif; font-size: 14px;
          color: #c41e3a; flex-shrink: 0; margin-top: 1px;
        }
        .note-text {
          font-size: 13.5px; font-weight: 300; line-height: 1.65; color: #5a4c47;
        }

        @media (max-width: 640px) {
          .stitch-row { grid-template-columns: 1fr; gap: 4px; padding: 12px 16px; }
          .stitch-row-head { display: none; }
          .tab-btn { padding: 11px 16px; font-size: 12px; }
          .tab-switcher { width: 100%; }
          .tab-switcher .tab-btn { flex: 1; justify-content: center; }
        }

        @media (prefers-reduced-motion: reduce) {
          .mesh-blob, .eyebrow-dot, .heading-bold { animation: none !important; }
          .cta-button, .tab-btn { transition: none !important; }
        }
      `}</style>
    </main>
  );
}