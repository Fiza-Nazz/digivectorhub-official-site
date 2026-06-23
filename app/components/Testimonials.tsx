"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SITE_STATS, TRUST_PILLARS } from "@/lib/site-data";

const STATS = [
  { label: "Designs Delivered", value: SITE_STATS.designsDelivered, suffix: "+", decimals: 0 },
  { label: "Client Satisfaction", value: SITE_STATS.satisfaction, suffix: "%", decimals: 0 },
  { label: "Avg. Turnaround", value: SITE_STATS.turnaroundHours, suffix: "H", decimals: 0 },
  { label: "Happy Clients", value: SITE_STATS.happyClients, suffix: "+", decimals: 0 },
];

function useInView<T extends HTMLElement>(threshold = 0.15) {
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

function StatCell({ value, suffix, decimals, label, active, accent }: { value: number; suffix: string; decimals: number; label: string; active: boolean; accent: string }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!active) return;
    let cur = 0;
    const inc = value / 60;
    const id = setInterval(() => {
      cur += inc;
      if (cur >= value) { setDisplay(value); clearInterval(id); }
      else setDisplay(Math.floor(cur));
    }, 20);
    return () => clearInterval(id);
  }, [active, value]);
  return (
    <div className="tm-stat">
      <div className="tm-stat-value" style={{ color: accent }}>{decimals ? display.toFixed(decimals) : display.toLocaleString()}{suffix}</div>
      <div className="tm-stat-label">{label}</div>
    </div>
  );
}

export default function Testimonials() {
  const { ref: sectionRef, inView } = useInView<HTMLDivElement>(0.1);
  const { ref: statsRef, inView: statsIn } = useInView<HTMLDivElement>(0.15);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Playfair+Display:wght@700;800&display=swap');
        .tm *, .tm *::before, .tm *::after { box-sizing: border-box; }
        .tm { font-family: 'Space Grotesk', sans-serif; }
        .tm-display { font-family: 'Playfair Display', serif; }
        @keyframes tm-rise { from { opacity:0; transform:translateY(32px); } to { opacity:1; transform:translateY(0); } }
        .tm-reveal { opacity:0; }
        .tm-reveal.in { animation: tm-rise 0.8s cubic-bezier(0.16,1,0.3,1) forwards; }
        .tm-pillar { background:#fff; border:1px solid rgba(17,17,17,0.08); padding:28px 24px; transition: border-color .3s, box-shadow .3s; height:100%; }
        .tm-pillar:hover { border-color:rgba(196,30,58,0.25); box-shadow:0 16px 40px rgba(17,17,17,0.08); }
        .tm-stats { display:grid; grid-template-columns:repeat(4,1fr); gap:1px; background:#eee; border:1px solid #eee; }
        .tm-stat { background:#fff; padding:32px 20px; text-align:center; }
        .tm-stat-value { font-family:'Playfair Display',serif; font-size:clamp(32px,4vw,44px); font-weight:800; line-height:1; }
        .tm-stat-label { font-size:11px; letter-spacing:0.12em; text-transform:uppercase; color:#999; margin-top:8px; }
        .tm-cta { display:inline-flex; align-items:center; gap:8px; margin-top:32px; padding:14px 28px; background:linear-gradient(135deg,#C41E3A,#a01830); color:#fff; font-size:12px; font-weight:700; letter-spacing:0.12em; text-transform:uppercase; text-decoration:none; }
        .tm-cta:hover { opacity:0.92; }
        @media (max-width:980px) {
          .tm-grid { grid-template-columns:1fr 1fr !important; }
          .tm-stats { grid-template-columns:1fr 1fr !important; }
          .tm-section { padding:80px 20px !important; }
        }
        @media (max-width:560px) {
          .tm-grid { grid-template-columns:1fr !important; }
          .tm-stats { grid-template-columns:1fr !important; }
          .tm-section { padding:64px 16px !important; }
        }
      `}</style>

      <section ref={sectionRef} className="tm tm-section" id="trust" aria-labelledby="trust-heading" style={{ padding: "100px 24px", background: "#fafaf9" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className={`tm-reveal ${inView ? "in" : ""}`} style={{ textAlign: "center", maxWidth: 680, margin: "0 auto 56px" }}>
            <span style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "#C41E3A", fontWeight: 600 }}>Why Choose Us</span>
            <h2 id="trust-heading" className="tm-display" style={{ fontSize: "clamp(32px,4.5vw,48px)", fontWeight: 800, color: "#111", margin: "12px 0 16px", lineHeight: 1.1 }}>
              Trusted by <span style={{ color: "#C41E3A", fontStyle: "italic" }}>{SITE_STATS.clientsLabel}</span> Clients
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.75, color: "#666", fontWeight: 300 }}>
              USA-based embroidery digitizing, vector art, and custom patches — {SITE_STATS.satisfactionLabel} satisfaction, {SITE_STATS.turnaroundLabel} standard turnaround.
            </p>
          </div>

          <div className={`tm-grid tm-reveal ${inView ? "in" : ""}`} style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16, marginBottom: 48 }}>
            {TRUST_PILLARS.map((item) => (
              <article key={item.title} className="tm-pillar">
                <span style={{ fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "#C41E3A", fontWeight: 700 }}>{item.service}</span>
                <h3 className="tm-display" style={{ fontSize: 22, fontWeight: 700, color: "#111", margin: "10px 0 8px" }}>{item.title}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.7, color: "#666", margin: 0 }}>{item.body}</p>
              </article>
            ))}
          </div>

          <div ref={statsRef} className="tm-stats">
            {STATS.map((s, i) => (
              <StatCell key={s.label} value={s.value} suffix={s.suffix} decimals={s.decimals} label={s.label} active={statsIn} accent={i % 2 === 0 ? "#C41E3A" : "#D4AF37"} />
            ))}
          </div>

          <div style={{ textAlign: "center" }}>
            <Link href="/contact-us" className="tm-cta">Start Your Order</Link>
          </div>
        </div>
      </section>
    </>
  );
}
