"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { EMBROIDERY_PRICING, PRICING_FROM, PRICING_RANGES, VECTOR_PRICING } from "@/lib/pricing";
import { SITE_STATS } from "@/lib/site-data";

type PriceTier = { label: string; price: string; unit: string };

type ServiceItem = {
  id: string;
  index: string;
  name: string;
  tagline: string;
  description: string;
  price: string;
  unit: string;
  priceTiers?: readonly PriceTier[];
  turnaround: string;
  formats: string[];
  highlights: string[];
  icon: string;
  featured?: boolean;
  href: string;
};

const SERVICES: ServiceItem[] = [
  {
    id: "embroidery",
    index: "01",
    name: "Embroidery Digitizing",
    tagline: "Stitch-perfect, machine-ready",
    description: "Hand-punched digitizing tuned for clean stitch flow, minimal thread breaks, and true-to-art density on any fabric.",
    price: PRICING_RANGES.embroidery,
    unit: "by stitch count & size",
    priceTiers: EMBROIDERY_PRICING.map((tier) => ({
      label: tier.label,
      price: tier.price,
      unit: tier.unit,
    })),
    turnaround: SITE_STATS.turnaroundLabel,
    formats: ["DST", "PES", "EXP", "JEF", "VP3", "XXX", "HUS"],
    highlights: ["Underlay tuned per fabric", "Push/pull compensation", "Free format conversion"],
    icon: "needle",
    featured: true,
    href: "/embroidery-digitizing",
  },
  {
    id: "vector",
    index: "02",
    name: "Vector Art Conversion",
    tagline: "Infinitely scalable artwork",
    description: "Raster logos rebuilt as crisp, layered vector paths — ready for screen print, signage, or any scale from favicon to billboard.",
    price: PRICING_RANGES.vector,
    unit: "by complexity",
    priceTiers: VECTOR_PRICING.map((tier) => ({
      label: tier.label,
      price: tier.price,
      unit: tier.unit,
    })),
    turnaround: SITE_STATS.turnaroundLabel,
    formats: ["AI", "EPS", "SVG", "PDF"],
    highlights: ["Pantone color matching", "Layered & editable paths", "Print + web variants"],
    icon: "vector",
    href: "/vector-art",
  },
  {
    id: "patches",
    index: "03",
    name: "Custom Patches",
    tagline: "From file to finished patch",
    description: "Full-service patch production — digitizing, border styling, and backing options for merrowed, embroidered, or PVC patches.",
    price: PRICING_FROM.patches,
    unit: "bulk & design quote",
    turnaround: SITE_STATS.turnaroundLabel,
    formats: ["DST", "PES", "Mockup PNG"],
    highlights: ["Iron-on · sew-on · Velcro", "3D puff simulation", "Bulk-order ready files"],
    icon: "patch",
    href: "/patches",
  },
];

const PROCESS = [
  { step: "Upload", detail: "Drop your artwork — any format, any size." },
  { step: "Quote", detail: "Pricing and turnaround confirmed within hours." },
  { step: "Craft", detail: "Our digitizers punch, trace, or build by hand." },
  { step: "Deliver", detail: "Machine-ready files land in your inbox." },
];

function ServiceIcon({ name }: { name: string }) {
  const s = { width: 26, height: 26, viewBox: "0 0 24 24", fill: "none" as const, stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  switch (name) {
    case "needle":
      return <svg {...s}><path d="M19.5 3.5L9 14M19.5 3.5l1 3-3 1M19.5 3.5l-3-1-1 3" /><circle cx="7" cy="16" r="1.1" fill="currentColor" stroke="none" /><path d="M9 14l-5.5 5.5a2 2 0 0 0 0 2.8v0a2 2 0 0 0 2.8 0L12 16.5" /></svg>;
    case "vector":
      return <svg {...s}><path d="M5 5l7 14 3-7 7-3-14-7-3 3z" /><circle cx="5" cy="5" r="1.6" /><circle cx="19" cy="12" r="1.6" /><circle cx="12" cy="19" r="1.6" /></svg>;
    case "patch":
      return <svg {...s}><path d="M12 2.5l8 4v6c0 5-3.5 7.8-8 9-4.5-1.2-8-4-8-9v-6l8-4z" /><path d="M8.5 12l2.3 2.3L16 9" /></svg>;
    default:
      return null;
  }
}

function useInView<T extends HTMLElement>(threshold = 0.12) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function ServiceCard({ service, delay, inView }: { service: ServiceItem; delay: number; inView: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });
  const [hovering, setHovering] = useState(false);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const ry = (px - 0.5) * 14;
    const rx = (0.5 - py) * 10;
    setTilt({ rx, ry, mx: px * 100, my: py * 100 });
  };

  const reset = () => { setHovering(false); setTilt({ rx: 0, ry: 0, mx: 50, my: 50 }); };

  return (
    <div
      ref={cardRef}
      className={`sv2-card sv2-reveal ${inView ? "in" : ""} ${service.featured ? "sv2-card-featured" : ""}`}
      style={{
        animationDelay: `${delay}s`,
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(0) ${hovering ? "scale(1.02)" : "scale(1)"}`,
      }}
      onMouseMove={onMouseMove}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={reset}
    >
      <div
        className="sv2-card-sheen"
        aria-hidden="true"
        style={{ background: `radial-gradient(420px circle at ${tilt.mx}% ${tilt.my}%, rgba(196,30,58,0.12), transparent 60%)`, opacity: hovering ? 1 : 0 }}
      />

      {service.featured && (
        <div className="sv2-badge">
          <span className="sv2-badge-dot" />
          Most Requested
        </div>
      )}

      <div className="sv2-card-index qs2-mono">{service.index}</div>

      <div className="sv2-card-icon">
        <ServiceIcon name={service.icon} />
      </div>

      <h3 className="qs2-display sv2-card-title">{service.name}</h3>
      <p className="sv2-card-tagline">{service.tagline}</p>
      <p className="sv2-card-desc">{service.description}</p>

      <ul className="sv2-card-highlights">
        {service.highlights.map((h) => (
          <li key={h}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C41E3A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12l5.5 6L20 6" /></svg>
            <span>{h}</span>
          </li>
        ))}
      </ul>

      <div className="sv2-card-formats">
        {service.formats.map((f) => (
          <span key={f} className="sv2-format-pill qs2-mono">{f}</span>
        ))}
      </div>

      <div className="sv2-card-footer">
        <div style={{ flex: 1, minWidth: 0 }}>
          {service.priceTiers ? (
            <ul className="sv2-price-tiers">
              {service.priceTiers.map((tier) => (
                <li key={tier.label} className="sv2-price-tier-row">
                  <span className="sv2-tier-label">{tier.label}</span>
                  <span className="sv2-tier-price qs2-display">{tier.price}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="sv2-price">
              <span className="qs2-display">{service.price}</span>
              <span className="sv2-price-unit">/ {service.unit}</span>
            </div>
          )}
          <div className="sv2-turnaround qs2-mono">⏱ {service.turnaround}</div>
        </div>
        <Link href={service.href} className="sv2-card-cta" aria-label={`Order ${service.name}`}>
          <span>Order Now</span>
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2 7h10M7.5 2.5L12 7l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </Link>
      </div>
    </div>
  );
}

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  const { ref: introRef, inView: introIn } = useInView<HTMLDivElement>(0.1);
  const { ref: cardsRef, inView: cardsIn } = useInView<HTMLDivElement>(0.08);
  const { ref: processRef, inView: processIn } = useInView<HTMLDivElement>(0.15);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const sec = sectionRef.current;
      if (!sec) return;
      const r = sec.getBoundingClientRect();
      setMousePos({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height });
    };
    window.addEventListener("mousemove", handler, { passive: true });
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  const parallaxX = useMemo(() => (mousePos.x - 0.5) * 18, [mousePos.x]);
  const parallaxY = useMemo(() => (mousePos.y - 0.5) * 10, [mousePos.y]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,700;0,800;0,900;1,700;1,800&family=JetBrains+Mono:wght@300;400;500&display=swap');

        .qs2, .qs2 *, .qs2 *::before, .qs2 *::after { box-sizing: border-box; }
        .qs2 { font-family: 'Space Grotesk', sans-serif; }
        .qs2-display { font-family: 'Playfair Display', serif; }
        .qs2-mono { font-family: 'JetBrains Mono', monospace; }

        @keyframes sv2-rise { from { opacity:0; transform:translateY(54px) scale(0.95); } to { opacity:1; transform:translateY(0) scale(1); } }
        @keyframes sv2-pulse-ring { 0%,100% { transform:scale(1); opacity:0.7; } 50% { transform:scale(1.5); opacity:0; } }
        @keyframes sv2-line-draw { from { clip-path:inset(0 100% 0 0); } to { clip-path:inset(0 0% 0 0); } }
        @keyframes sv2-float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-8px); } }
        @keyframes sv2-shimmer { from { transform:translateX(-200%) skewX(-20deg); } to { transform:translateX(400%) skewX(-20deg); } }
        @keyframes sv2-spin-slow { to { transform:rotate(360deg); } }
        @keyframes sv2-glow-pulse { 0%,100% { opacity:0.35; } 50% { opacity:0.8; } }
        @keyframes sv2-badge-glow { 0%,100% { box-shadow:0 0 0 0 rgba(196,30,58,0.4); } 50% { box-shadow:0 0 0 6px rgba(196,30,58,0); } }
        @keyframes sv2-num-rise { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:translateY(0); } }

        .sv2-reveal { opacity:0; }
        .sv2-reveal.in { animation: sv2-rise 0.9s cubic-bezier(0.16,1,0.3,1) forwards; }

        .sv2-card {
          position: relative;
          background: #ffffff;
          border: 1px solid rgba(17,17,17,0.09);
          border-radius: 18px;
          padding: 36px 30px 30px;
          transition: border-color 0.4s ease, box-shadow 0.4s ease;
          transform-style: preserve-3d;
          will-change: transform;
          box-shadow: 0 10px 30px rgba(17,17,17,0.05);
          overflow: hidden;
        }
        .sv2-card:hover { border-color: rgba(196,30,58,0.3); box-shadow: 0 30px 60px rgba(17,17,17,0.12), 0 0 0 1px rgba(196,30,58,0.08); }
        .sv2-card-featured { border-color: rgba(196,30,58,0.35); box-shadow: 0 18px 44px rgba(196,30,58,0.1); }
        .sv2-card-featured::after {
          content: ''; position: absolute; inset: -1px; border-radius: 18px; padding: 1px;
          background: linear-gradient(135deg, rgba(196,30,58,0.5), rgba(212,175,55,0.4), rgba(196,30,58,0.2));
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor; mask-composite: exclude;
          pointer-events: none;
        }
        .sv2-card-sheen { position:absolute; inset:0; pointer-events:none; transition: opacity 0.35s ease; border-radius: 18px; }

        .sv2-badge {
          position: absolute; top: 22px; right: 22px;
          display: inline-flex; align-items: center; gap: 6px;
          background: linear-gradient(135deg,#C41E3A,#a01830);
          color: #fff; font-size: 10px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
          padding: 6px 12px; border-radius: 999px;
          animation: sv2-badge-glow 2.4s ease-in-out infinite;
        }
        .sv2-badge-dot { width: 5px; height: 5px; border-radius: 50%; background: #fff; }

        .sv2-card-index { font-size: 13px; color: rgba(196,30,58,0.45); letter-spacing: 0.1em; margin-bottom: 18px; }
        .sv2-card-icon {
          width: 56px; height: 56px; border-radius: 14px;
          background: linear-gradient(135deg, rgba(196,30,58,0.1), rgba(212,175,55,0.08));
          color: #C41E3A; display: flex; align-items: center; justify-content: center;
          margin-bottom: 22px; transition: transform 0.4s cubic-bezier(0.16,1,0.3,1);
        }
        .sv2-card:hover .sv2-card-icon { transform: scale(1.08) rotate(-4deg); }
        .sv2-card-title { font-size: 24px; font-weight: 800; color: #111; margin-bottom: 4px; line-height: 1.15; }
        .sv2-card-tagline { font-size: 12.5px; color: #b8860b; font-weight: 600; letter-spacing: 0.03em; margin-bottom: 14px; }
        .sv2-card-desc { font-size: 13.5px; line-height: 1.7; color: rgba(17,17,17,0.55); font-weight: 300; margin-bottom: 20px; }

        .sv2-card-highlights { list-style: none; display: flex; flex-direction: column; gap: 9px; margin-bottom: 22px; }
        .sv2-card-highlights li { display: flex; align-items: center; gap: 9px; font-size: 12.5px; color: rgba(17,17,17,0.68); font-weight: 500; }

        .sv2-card-formats { display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 26px; }
        .sv2-format-pill { font-size: 10.5px; padding: 5px 10px; border-radius: 6px; background: #faf7f2; border: 1px solid rgba(17,17,17,0.08); color: rgba(17,17,17,0.55); letter-spacing: 0.04em; }

        .sv2-card-footer { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; padding-top: 18px; border-top: 1px solid rgba(17,17,17,0.07); }
        .sv2-price { display: flex; align-items: baseline; gap: 6px; }
        .sv2-price .qs2-display { font-size: 28px; font-weight: 800; color: #C41E3A; }
        .sv2-price-unit { font-size: 11px; color: rgba(17,17,17,0.4); }
        .sv2-price-tiers { list-style: none; display: flex; flex-direction: column; gap: 8px; margin-bottom: 4px; }
        .sv2-price-tier-row { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
        .sv2-tier-label { font-size: 11px; color: rgba(17,17,17,0.55); line-height: 1.35; flex: 1; min-width: 0; }
        .sv2-tier-price { font-size: 16px !important; font-weight: 800 !important; color: #C41E3A; white-space: nowrap; flex-shrink: 0; }
        .sv2-turnaround { font-size: 10.5px; color: rgba(17,17,17,0.4); margin-top: 3px; letter-spacing: 0.03em; }

        .sv2-card-cta {
          position: relative; overflow: hidden;
          display: inline-flex; align-items: center; gap: 8px;
          padding: 11px 18px; border-radius: 999px; border: none;
          background: #111; color: #fff; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
          cursor: pointer; transition: all 0.35s cubic-bezier(0.16,1,0.3,1); flex-shrink: 0;
          text-decoration: none;
        }
        .sv2-card-cta:hover { background: linear-gradient(135deg,#C41E3A,#a01830); transform: translateY(-2px); box-shadow: 0 14px 30px rgba(196,30,58,0.35); }

        .sv2-process-track { position: relative; display: grid; grid-template-columns: repeat(4, 1fr); gap: 28px; }
        .sv2-process-line {
          position: absolute; top: 27px; left: 6%; right: 6%; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(196,30,58,0.35) 15%, rgba(212,175,55,0.35) 85%, transparent);
        }
        .sv2-process-step { position: relative; text-align: center; }
        .sv2-process-num {
          width: 54px; height: 54px; margin: 0 auto 16px; border-radius: 50%;
          background: #fff; border: 1.5px solid rgba(196,30,58,0.25);
          display: flex; align-items: center; justify-content: center;
          font-family: 'Playfair Display', serif; font-weight: 800; font-size: 18px; color: #C41E3A;
          position: relative; z-index: 2; transition: all 0.4s cubic-bezier(0.16,1,0.3,1);
          box-shadow: 0 6px 18px rgba(17,17,17,0.06);
        }
        .sv2-process-step:hover .sv2-process-num { transform: translateY(-4px) scale(1.06); background: linear-gradient(135deg,#C41E3A,#a01830); color: #fff; border-color: transparent; box-shadow: 0 16px 30px rgba(196,30,58,0.3); }
        .sv2-process-title { font-size: 14.5px; font-weight: 700; color: #111; margin-bottom: 6px; }
        .sv2-process-detail { font-size: 12px; color: rgba(17,17,17,0.5); line-height: 1.6; font-weight: 300; }

        @media (max-width: 980px) {
          .sv2-section { padding: 80px 20px 100px !important; }
          .sv2-cards-grid { grid-template-columns: 1fr !important; margin-bottom: 72px !important; }
          .sv2-intro { margin-bottom: 56px !important; }
          .sv2-process-track { grid-template-columns: 1fr 1fr !important; row-gap: 36px; }
          .sv2-process-line { display: none; }
        }
        @media (max-width: 768px) {
          .sv2-card { padding: 28px 22px 24px !important; }
          .sv2-card-footer { flex-direction: column; align-items: stretch !important; gap: 16px !important; }
          .sv2-tier-label { font-size: 10.5px !important; }
          .sv2-tier-price { font-size: 15px !important; }
          .sv2-card-cta { width: 100%; justify-content: center; }
          .sv2-badge { top: 16px; right: 16px; font-size: 9px; padding: 5px 10px; }
        }
        @media (max-width: 560px) {
          .sv2-section { padding: 72px 16px 88px !important; }
          .sv2-process-track { grid-template-columns: 1fr !important; }
          .sv2-card-title { font-size: 21px !important; }
          .sv2-price .qs2-display { font-size: 24px !important; }
        }
        @media (prefers-reduced-motion: reduce) {
          .sv2-reveal { opacity: 1 !important; animation: none !important; }
          * { transition: none !important; animation: none !important; }
        }
      `}</style>

      <section
        ref={sectionRef}
        className="qs2 sv2-section"
        id="services"
        aria-labelledby="services-h"
        style={{ position: "relative", padding: "120px 24px 140px", background: "#ffffff", overflow: "hidden" }}
      >
        {/* Soft radial glows */}
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <div style={{
            position: "absolute", top: "-15%", right: "-8%", width: "55%", height: "60%",
            background: "radial-gradient(ellipse, rgba(196,30,58,0.06) 0%, transparent 60%)",
            transform: `translate(${-parallaxX * 0.3}px, ${parallaxY * 0.2}px)`,
            animation: "sv2-glow-pulse 9s ease-in-out infinite", transition: "transform 0.5s ease",
          }} />
          <div style={{
            position: "absolute", bottom: "-15%", left: "-8%", width: "50%", height: "55%",
            background: "radial-gradient(ellipse, rgba(212,175,55,0.07) 0%, transparent 60%)",
            transform: `translate(${parallaxX * 0.25}px, ${-parallaxY * 0.2}px)`,
            animation: "sv2-glow-pulse 12s 1.5s ease-in-out infinite", transition: "transform 0.5s ease",
          }} />
        </div>

        {/* Dotted texture */}
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, opacity: 0.5, backgroundImage: "radial-gradient(rgba(17,17,17,0.06) 1px, transparent 1px)", backgroundSize: "22px 22px", pointerEvents: "none" }} />

        <div style={{ maxWidth: "1300px", margin: "0 auto", position: "relative", zIndex: 2 }}>

          {/* Intro */}
          <div ref={introRef} className={`sv2-reveal sv2-intro ${introIn ? "in" : ""}`} style={{ textAlign: "center", maxWidth: "760px", margin: "0 auto 90px" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "7px 20px", border: "1px solid rgba(196,30,58,0.3)", background: "rgba(196,30,58,0.05)", marginBottom: "28px", borderRadius: "999px" }}>
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#C41E3A", display: "inline-block", position: "relative" }}>
                <span style={{ position: "absolute", inset: "-4px", borderRadius: "50%", border: "1px solid #C41E3A", animation: "sv2-pulse-ring 2s infinite" }} />
              </span>
              <span className="qs2-mono" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "0.2em", color: "#C41E3A", textTransform: "uppercase" }}>What We Craft</span>
            </div>

            <h2 id="services-h" className="qs2-display" style={{ fontSize: "clamp(40px,5.5vw,64px)", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.03em", color: "#111111", marginBottom: "20px" }}>
              Services Built For <span style={{ color: "#C41E3A", fontStyle: "italic" }}>Makers</span>
            </h2>

            <div style={{ width: "60px", height: "2px", background: "linear-gradient(90deg,#C41E3A,#D4AF37)", margin: "0 auto 28px", animation: "sv2-line-draw 1.2s 0.3s both" }} />

            <p style={{ fontSize: "17px", lineHeight: 1.8, color: "rgba(17,17,17,0.55)", fontWeight: 300, maxWidth: "560px", margin: "0 auto" }}>
              Three disciplines, one studio standard: precise, fast, and built to run clean on the machines you actually use.
            </p>
          </div>

          {/* Cards */}
          <div ref={cardsRef} className="sv2-cards-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "28px", marginBottom: "110px" }}>
            {SERVICES.map((service, i) => (
              <ServiceCard key={service.id} service={service} delay={0.12 * i} inView={cardsIn} />
            ))}
          </div>

          {/* Process */}
          <div ref={processRef} className={`sv2-reveal ${processIn ? "in" : ""}`}>
            <div style={{ textAlign: "center", marginBottom: "56px" }}>
              <span className="qs2-mono" style={{ fontSize: "10px", color: "rgba(184,134,11,0.8)", letterSpacing: "0.2em", textTransform: "uppercase" }}>The Process</span>
              <h3 className="qs2-display" style={{ fontSize: "clamp(26px,3vw,34px)", fontWeight: 800, color: "#111", marginTop: "10px" }}>
                From file to <span style={{ color: "#C41E3A", fontStyle: "italic" }}>finished</span>
              </h3>
            </div>

            <div className="sv2-process-track">
              <div className="sv2-process-line" aria-hidden="true" />
              {PROCESS.map((p, i) => (
                <div key={p.step} className="sv2-process-step">
                  <div className="sv2-process-num" style={{ animation: processIn ? `sv2-num-rise 0.6s ${0.15 * i}s both` : undefined }}>{i + 1}</div>
                  <div className="sv2-process-title">{p.step}</div>
                  <div className="sv2-process-detail">{p.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}