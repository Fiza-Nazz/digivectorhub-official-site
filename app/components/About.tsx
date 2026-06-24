"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useCallback } from "react";
import { PRICING_FROM } from "@/lib/pricing";
import { SITE_STATS } from "@/lib/site-data";

const VALUES = [
  {
    accent: "#D4AF37",
    title: "Free Revisions",
    body: "Free revisions on every order until you approve the final file — no extra charge.",
    num: "01",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 4C8.477 4 4 8.477 4 14s4.477 10 10 10 10-4.477 10-10" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M20 4l4 4-4 4" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    accent: "#C41E3A",
    title: "Embroidery Digitizing Formats",
    body: "DST, PES, EXP, JEF, VP3, XXX, and HUS — all major embroidery machine formats included at no extra cost.",
    num: "02",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="12" stroke="#C41E3A" strokeWidth="1.5"/>
        <path d="M9 14l3.5 3.5L19 10" stroke="#C41E3A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    accent: "#D4AF37",
    title: "Vector Art Formats",
    body: "AI, EPS, SVG, and PDF — layered, editable vector files ready for print, signage, and production.",
    num: "03",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M6 22L14 6l8 16H6z" stroke="#D4AF37" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M10 16h8" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    accent: "#C41E3A",
    title: "Patch Formats",
    body: "DST, PES, and mockup PNG — patch-ready digitized stitch files plus visual proofs for sample approval.",
    num: "04",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="4" y="4" width="9" height="9" stroke="#C41E3A" strokeWidth="1.5"/>
        <rect x="15" y="4" width="9" height="9" stroke="#D4AF37" strokeWidth="1.5"/>
        <rect x="4" y="15" width="9" height="9" stroke="#D4AF37" strokeWidth="1.5"/>
        <rect x="15" y="15" width="9" height="9" stroke="#C41E3A" strokeWidth="1.5"/>
      </svg>
    ),
  },
];

const MILESTONES = [
  { year: "2018", event: "Founded in Fremont, CA with a single embroidery digitizer.", side: "left" },
  { year: "2020", event: "Expanded to full vector art conversions & custom patch production.", side: "right" },
  { year: "2022", event: `Grew to ${SITE_STATS.clientsLabel} satisfied clients across the USA.`, side: "left" },
  { year: "2024", event: "Launched 24-hour turnaround guarantee — industry first at our price point.", side: "right" },
  { year: "2025", event: `${SITE_STATS.designsLabel} completed designs. ${SITE_STATS.satisfactionLabel} satisfaction. Still growing.`, side: "left" },
];

const STATS = [
  { value: SITE_STATS.designsDelivered, suffix: "+", label: "Designs Completed", color: "#C41E3A" },
  { value: SITE_STATS.satisfaction,   suffix: "%", label: "Client Satisfaction", color: "#D4AF37" },
  { value: SITE_STATS.happyClients,  suffix: "+", label: "Happy Clients",       color: "#C41E3A" },
  { value: SITE_STATS.yearsExperience, suffix: "+", label: "Years Excellence",    color: "#D4AF37" },
];

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function Counter({ end, suffix, trigger }: { end: number; suffix: string; trigger: boolean }) {
  const [val, setVal] = useState(0);
  const done = useRef(false);
  useEffect(() => {
    if (!trigger || done.current) return;
    done.current = true;
    let cur = 0;
    const steps = 70;
    const inc = end / steps;
    const id = setInterval(() => {
      cur += inc;
      if (cur >= end) { setVal(end); clearInterval(id); }
      else setVal(Math.floor(cur));
    }, 20);
  }, [trigger, end]);
  return <>{val}{suffix}</>;
}

export default function AboutPage() {
  const statsInView   = useInView(0.2);
  const missionInView = useInView(0.1);
  const valuesInView  = useInView(0.1);
  const timelineInView = useInView(0.1);
  const ctaInView     = useInView(0.2);

  return (
    <>
      <style>{`
        .ab * { box-sizing: border-box; margin: 0; padding: 0; }

        /* ── Core reveal animations ── */
        @keyframes ab-up   { from { opacity:0; transform:translateY(40px); } to { opacity:1; transform:translateY(0); } }
        @keyframes ab-left { from { opacity:0; transform:translateX(-40px); } to { opacity:1; transform:translateX(0); } }
        @keyframes ab-right{ from { opacity:0; transform:translateX(40px); } to { opacity:1; transform:translateX(0); } }
        @keyframes ab-scalein { from { opacity:0; transform:scale(0.92); } to { opacity:1; transform:scale(1); } }
        @keyframes ab-linegrow { from { transform:scaleX(0); } to { transform:scaleX(1); } }
        @keyframes ab-counter { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }

        /* ── Decorative ambient ── */
        @keyframes ab-spin  { from { transform:rotate(0deg);   } to { transform:rotate(360deg); } }
        @keyframes ab-spincw{ from { transform:rotate(0deg);   } to { transform:rotate(-360deg);} }
        @keyframes ab-pulse { 0%,100%{opacity:.5;} 50%{opacity:1;} }

        /* ── Value card underline draw ── */
        @keyframes ab-drawline { from{width:0;} to{width:40px;} }

        /* ── Timeline dot pop ── */
        @keyframes ab-dotpop {
          0%   { transform:rotate(45deg) scale(0); }
          70%  { transform:rotate(45deg) scale(1.15); }
          100% { transform:rotate(45deg) scale(1); }
        }

        /* ── Hero number ticker ── */
        @keyframes ab-ticker { from{opacity:0;transform:translateY(100%)} to{opacity:1;transform:translateY(0)} }

        /* ── Shimmer sweep on stat cards ── */
        @keyframes ab-shim {
          0%   { left:-80%; }
          100% { left:160%; }
        }

        /* ── Stat underline ── */
        @keyframes ab-statline { from{width:0;} to{width:48px;} }

        /* ── Value card hover: only the accent line draws, card stays still ── */
        .ab-val-card { transition: box-shadow .35s ease, border-color .35s ease; }
        .ab-val-card:hover { box-shadow: 0 20px 56px rgba(196,30,58,.09); border-color: rgba(196,30,58,.22) !important; }
        .ab-val-card .ab-accent-line { width:0; transition: width .45s cubic-bezier(.22,1,.36,1); }
        .ab-val-card:hover .ab-accent-line { width:40px !important; }

        /* ── Stat card: shimmer only, card stays still ── */
        .ab-stat-card { position:relative; overflow:hidden; }
        .ab-stat-card .ab-shim-layer { position:absolute;top:0;left:-80%;width:45%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-15deg);opacity:0; }
        .ab-stat-card:hover .ab-shim-layer { opacity:1; animation:ab-shim .55s ease forwards; }

        /* ── CTA button: inner glow only, button stays still ── */
        .ab-btn-primary { position:relative; overflow:hidden; display:inline-flex; align-items:center; gap:9px;
          padding:15px 36px; background:#C41E3A; color:#fff; border:none; cursor:pointer;
          font-family:var(--font-body); font-weight:700; font-size:11px; letter-spacing:.18em; text-transform:uppercase;
          transition:background .25s; }
        .ab-btn-primary::after { content:''; position:absolute; inset:0; background:rgba(255,255,255,0); transition:background .25s; }
        .ab-btn-primary:hover { background:#a81a30; }
        .ab-btn-primary:hover::after { background:rgba(255,255,255,.06); }

        .ab-btn-outline { display:inline-flex; align-items:center; gap:9px;
          padding:14px 32px; background:transparent; color:#111; border:1.5px solid #111; cursor:pointer;
          font-family:var(--font-body); font-weight:600; font-size:11px; letter-spacing:.15em; text-transform:uppercase;
          transition:border-color .25s, color .25s; }
        .ab-btn-outline:hover { border-color:#C41E3A; color:#C41E3A; }

        /* ── Mission image: only border glows, no movement ── */
        .ab-img-wrap { transition: box-shadow .4s ease; }
        .ab-img-wrap:hover { box-shadow: 0 24px 64px rgba(196,30,58,.14); }

        /* ── Timeline dot hover glow ── */
        .ab-tl-dot { transition: box-shadow .3s ease; }
        .ab-tl-dot:hover { box-shadow: 0 0 0 8px rgba(196,30,58,.08); }

        /* ── Feature list item: arrow brightens ── */
        .ab-feat-row .ab-feat-icon { transition: background .25s; }
        .ab-feat-row:hover .ab-feat-icon { background: rgba(196,30,58,.14); }

        @media (max-width:900px) {
          .ab-hero { padding-top:120px !important; padding-bottom:72px !important; }
          .ab-hero-inner { flex-direction:column !important; align-items:flex-start !important; gap:48px !important; }
          .ab-hero-visual { width:100% !important; max-width:520px !important; flex:none !important; }
          .ab-container { padding-left:24px !important; padding-right:24px !important; }
          .ab-mission-section { padding:80px 0 !important; }
          .ab-values-section { padding:72px 0 !important; }
          .ab-timeline-section { padding:80px 0 !important; }
          .ab-mission-inner { flex-direction:column !important; gap:48px !important; }
          .ab-mission-img   { width:100% !important; flex:none !important; }
          .ab-val-grid      { grid-template-columns:1fr !important; }
          .ab-stats-grid    { grid-template-columns:1fr 1fr !important; }
          .ab-val-card      { padding:32px 24px !important; }
        }
        @media (max-width:640px) {
          .ab-hero { padding-top:108px !important; padding-bottom:56px !important; }
          .ab-container { padding-left:16px !important; padding-right:16px !important; }
          .ab-mission-section { padding:64px 0 !important; }
          .ab-values-section { padding:56px 0 !important; }
          .ab-timeline-section { padding:64px 0 !important; }
          .ab-cta-section { padding:72px 16px !important; }
          .ab-stats-grid { grid-template-columns:1fr !important; }
          .ab-stat-card { padding:32px 20px !important; }
          .ab-stat-num { font-size:44px !important; }
          .ab-tl-spine { display:none !important; }
          .ab-tl-row { flex-direction:column !important; gap:12px !important; align-items:flex-start !important; margin-bottom:36px !important; }
          .ab-tl-left, .ab-tl-right { text-align:left !important; padding:0 !important; flex:none !important; width:100% !important; }
          .ab-tl-left:empty, .ab-tl-right:empty { display:none !important; }
          .ab-tl-dot-wrap { margin-left:0 !important; }
          .ab-hero-deco { display:none !important; }
          .ab-mission-watermark { display:none !important; }
        }
      `}</style>

      <main className="ab" style={{ background:"#ffffff", overflowX:"hidden" }}>

        {/* ══════════════════════════════════════════════
            HERO  —  pure white bg
        ══════════════════════════════════════════════ */}
        <section className="ab-hero" style={{ position:"relative", paddingTop:"140px", paddingBottom:"100px", background:"#fff", overflow:"hidden" }}>

          {/* Subtle dot grid */}
          <div aria-hidden="true" style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(circle,rgba(196,30,58,.055) 1px,transparent 1px)", backgroundSize:"28px 28px", pointerEvents:"none" }} />

          {/* Decorative spinning rings — top-right, ambient only */}
          <div aria-hidden="true" className="ab-hero-deco" style={{ position:"absolute", top:"-60px", right:"-60px", width:"340px", height:"340px", border:"1px dashed rgba(196,30,58,.10)", borderRadius:"50%", animation:"ab-spin 40s linear infinite", pointerEvents:"none" }} />
          <div aria-hidden="true" className="ab-hero-deco" style={{ position:"absolute", top:"-20px", right:"-20px", width:"220px", height:"220px", border:"1px dashed rgba(212,175,55,.08)", borderRadius:"50%", animation:"ab-spincw 28s linear infinite", pointerEvents:"none" }} />

          {/* Crimson glow blob bottom-left */}
          <div aria-hidden="true" style={{ position:"absolute", bottom:"-10%", left:"-5%", width:"40%", height:"60%", background:"radial-gradient(ellipse,rgba(196,30,58,.05) 0%,transparent 70%)", animation:"ab-pulse 9s ease-in-out infinite", pointerEvents:"none" }} />

          <div className="ab-hero-inner ab-container" style={{ maxWidth:"1320px", margin:"0 auto", padding:"0 40px", position:"relative", zIndex:2, display:"flex", alignItems:"center", gap:"64px" }}>

            <div className="ab-hero-copy" style={{ flex:1, minWidth:0 }}>

            {/* Eyebrow */}
            <div style={{ animation:"ab-up .6s .05s both ease-out", display:"flex", alignItems:"center", gap:"14px", marginBottom:"28px" }}>
              <div style={{ width:"36px", height:"1px", background:"#C41E3A" }} />
              <span style={{ fontFamily:"var(--font-body)", fontSize:"10px", letterSpacing:".28em", color:"#C41E3A", textTransform:"uppercase" }}>Est. 2018 — Fremont, CA</span>
            </div>

            {/* Headline */}
            <div style={{ marginBottom:"32px" }}>
              <div style={{ animation:"ab-up .8s .15s both ease-out", fontFamily:"var(--font-heading)", fontWeight:900, fontSize:"clamp(36px,4.2vw,58px)", lineHeight:1.0, letterSpacing:"-.03em", color:"#111" }}>Craft</div>
              <div style={{ animation:"ab-up .8s .28s both ease-out", fontFamily:"var(--font-heading)", fontWeight:400, fontStyle:"italic", fontSize:"clamp(32px,3.8vw,52px)", lineHeight:1.05, letterSpacing:"-.02em", color:"#C41E3A" }}>Meets</div>
              <div style={{ animation:"ab-up .8s .40s both ease-out", fontFamily:"var(--font-heading)", fontWeight:900, fontSize:"clamp(36px,4.2vw,58px)", lineHeight:1.0, letterSpacing:"-.03em", color:"#111" }}>
                Digital <span style={{ color:"#D4AF37" }}>Precision.</span>
              </div>
            </div>

            {/* Gold rule */}
            <div style={{ animation:"ab-linegrow .7s .55s both ease-out", transformOrigin:"left", width:"56px", height:"2px", background:"linear-gradient(90deg,#C41E3A,#D4AF37)", marginBottom:"28px" }} />

            {/* Lead paragraph */}
            <p style={{ animation:"ab-up .7s .6s both ease-out", fontFamily:"var(--font-body)", fontWeight:300, fontSize:"17px", lineHeight:1.85, color:"var(--text-body)", maxWidth:"540px", letterSpacing:".01em", marginBottom:"36px" }}>
              Based in <strong style={{ fontWeight:600, color:"#111" }}>California</strong>, DigiVector Hub converts artwork into machine-ready embroidery files and pixel-perfect vectors — serving apparel brands, sports teams, and promo companies across the USA.
            </p>

            {/* Badge pills */}
            <div style={{ animation:"ab-up .7s .72s both ease-out", display:"flex", gap:"10px", flexWrap:"wrap", marginBottom:"40px" }}>
              {["USA-Based Team","24h Delivery","All Machines","Free Revisions"].map(b => (
                <span key={b} style={{ display:"inline-flex", alignItems:"center", gap:"7px", padding:"8px 16px", border:"1px solid #eee", fontFamily:"var(--font-body)", fontWeight:600, fontSize:"11.5px", color:"#333", letterSpacing:".04em", background:"#fff", boxShadow:"0 2px 8px rgba(0,0,0,.04)" }}>
                  <span style={{ width:"5px", height:"5px", background:"#C41E3A", borderRadius:"50%", flexShrink:0 }} />
                  {b}
                </span>
              ))}
            </div>

            {/* CTA row */}
            <div style={{ animation:"ab-up .7s .84s both ease-out", display:"flex", gap:"14px", alignItems:"center", flexWrap:"wrap" }}>
              <Link href="/#quote" style={{ textDecoration:"none" }}>
                <button className="ab-btn-primary">
                  Get a Free Quote
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true"><path d="M2 6.5h9M6.5 2L11 6.5 6.5 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
              </Link>
              <Link href="/contact-us" style={{ textDecoration:"none" }}>
                <button className="ab-btn-outline">Contact Us</button>
              </Link>
            </div>
            </div>

            {/* Hero visual — embroidery sample */}
            <div
              className="ab-hero-visual"
              style={{
                flex:"0 0 420px",
                width:"420px",
                animation:"ab-up .85s .35s both ease-out",
              }}
            >
              <div className="ab-img-wrap" style={{ position:"relative" }}>
                <div aria-hidden="true" style={{ position:"absolute", top:"16px", left:"16px", right:"-16px", bottom:"-16px", border:"1.5px solid rgba(196,30,58,.12)", zIndex:0, pointerEvents:"none" }} />
                <div aria-hidden="true" style={{ position:"absolute", top:"8px", left:"8px", right:"-8px", bottom:"-8px", border:"1px solid rgba(212,175,55,.10)", zIndex:0, pointerEvents:"none" }} />
                <div aria-hidden="true" style={{ position:"absolute", top:"-8px", left:"-8px", width:"28px", height:"28px", borderTop:"3px solid #D4AF37", borderLeft:"3px solid #D4AF37", zIndex:4 }} />
                <div aria-hidden="true" style={{ position:"absolute", bottom:"-24px", right:"-24px", width:"28px", height:"28px", borderBottom:"3px solid #C41E3A", borderRight:"3px solid #C41E3A", zIndex:4 }} />
                <div style={{ position:"relative", zIndex:2, overflow:"hidden", background:"#fff", boxShadow:"0 24px 64px rgba(17,17,17,.08)" }}>
                  <Image
                    src="/emb14.png"
                    alt="Embroidery digitizing sample — DigiVector Hub"
                    width={640}
                    height={640}
                    style={{ width:"100%", height:"auto", display:"block", objectFit:"cover" }}
                    priority
                  />
                  <div style={{ position:"absolute", bottom:0, left:0, right:0, padding:"20px 22px", background:"linear-gradient(0deg,rgba(10,8,6,.88) 0%,transparent 100%)" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
                      <div style={{ width:"20px", height:"1px", background:"#D4AF37" }} />
                      <span style={{ fontFamily:"var(--font-body)", fontSize:"9px", letterSpacing:".26em", textTransform:"uppercase", color:"rgba(255,255,255,.75)" }}>
                        Stitch-Perfect Digitizing
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom divider line */}
          <div aria-hidden="true" style={{ position:"absolute", bottom:0, left:0, right:0, height:"1.5px", background:"linear-gradient(90deg,transparent,#C41E3A 30%,#D4AF37 70%,transparent)" }} />
        </section>

        {/* ══════════════════════════════════════════════
            STATS BAR
        ══════════════════════════════════════════════ */}
        <section ref={statsInView.ref} style={{ background:"#fff", borderBottom:"1px solid #f0ece8" }}>
          <div className="ab-stats-grid" style={{ maxWidth:"1320px", margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"1px", background:"#f0ece8" }}>
            {STATS.map((s, i) => (
              <div key={s.label} className="ab-stat-card" style={{ background:"#fff", padding:"48px 28px", textAlign:"center",
                opacity: statsInView.visible ? 1 : 0,
                transform: statsInView.visible ? "translateY(0)" : "translateY(28px)",
                transition:`opacity .65s ${i*.1}s ease, transform .65s ${i*.1}s cubic-bezier(.22,1,.36,1)` }}>
                <div className="ab-shim-layer" />
                {/* Number */}
                <div style={{ overflow:"hidden" }}>
                  <div className="ab-stat-num" style={{ fontFamily:"var(--font-heading)", fontWeight:900, fontSize:"60px", color:s.color, lineHeight:1, letterSpacing:"-.03em",
                    animation: statsInView.visible ? `ab-counter .55s ${i*.1+.15}s both ease-out` : "none" }}>
                    <Counter end={s.value} suffix={s.suffix} trigger={statsInView.visible} />
                  </div>
                </div>
                <div style={{ fontFamily:"var(--font-body)", fontSize:"9.5px", letterSpacing:".22em", textTransform:"uppercase", color:"var(--text-caption)", marginTop:"10px" }}>{s.label}</div>
                {/* Animated underline — draws in once on scroll */}
                <div style={{ margin:"14px auto 0", height:"1.5px", background:s.color,
                  width: statsInView.visible ? "48px" : "0",
                  transition:`width .8s ${i*.1+.35}s ease` }} />
              </div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            MISSION
        ══════════════════════════════════════════════ */}
        <section className="ab-mission-section" ref={missionInView.ref} style={{ padding:"120px 0", background:"#fff", position:"relative", overflow:"hidden" }}>
          {/* Watermark */}
          <div aria-hidden="true" className="ab-mission-watermark" style={{ position:"absolute", right:"-2%", top:"50%", transform:"translateY(-50%)", fontFamily:"var(--font-heading)", fontSize:"280px", fontWeight:900, color:"rgba(196,30,58,.028)", lineHeight:1, letterSpacing:"-.06em", userSelect:"none", pointerEvents:"none" }}>DVH</div>

          <div className="ab-mission-inner ab-container" style={{ maxWidth:"1320px", margin:"0 auto", padding:"0 40px", display:"flex", alignItems:"center", gap:"80px" }}>

            {/* Image */}
            <div className="ab-mission-img" style={{ flex:"0 0 460px", width:"460px",
              opacity: missionInView.visible ? 1 : 0,
              transform: missionInView.visible ? "translateX(0)" : "translateX(-48px)",
              transition:"opacity .85s ease, transform .85s cubic-bezier(.22,1,.36,1)" }}>
              <div className="ab-img-wrap" style={{ position:"relative" }}>
                {/* Offset frame */}
                <div aria-hidden="true" style={{ position:"absolute", top:"16px", left:"16px", right:"-16px", bottom:"-16px", border:"1.5px solid rgba(196,30,58,.12)", zIndex:0, pointerEvents:"none" }} />
                <div aria-hidden="true" style={{ position:"absolute", top:"8px", left:"8px", right:"-8px", bottom:"-8px", border:"1px solid rgba(212,175,55,.10)", zIndex:0, pointerEvents:"none" }} />
                {/* Corner accents */}
                <div aria-hidden="true" style={{ position:"absolute", top:"-8px", left:"-8px", width:"28px", height:"28px", borderTop:"3px solid #D4AF37", borderLeft:"3px solid #D4AF37", zIndex:4 }} />
                <div aria-hidden="true" style={{ position:"absolute", bottom:"-24px", right:"-24px", width:"28px", height:"28px", borderBottom:"3px solid #C41E3A", borderRight:"3px solid #C41E3A", zIndex:4 }} />
                <div style={{ position:"relative", zIndex:2, overflow:"hidden" }}>
                  <Image src="/vec1.png" alt="DigiVector Hub embroidery and vector art precision" width={640} height={520}
                    style={{ width:"100%", height:"auto", display:"block", objectFit:"cover" }} priority />
                  {/* Caption strip */}
                  <div style={{ position:"absolute", bottom:0, left:0, right:0, padding:"20px 22px", background:"linear-gradient(0deg,rgba(10,8,6,.88) 0%,transparent 100%)" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
                      <div style={{ width:"20px", height:"1px", background:"#D4AF37" }} />
                      <span style={{ fontFamily:"var(--font-body)", fontSize:"9px", letterSpacing:".26em", textTransform:"uppercase", color:"rgba(255,255,255,.75)" }}>Precision Embroidery — Since 2018</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Copy */}
            <div style={{ flex:1, minWidth:0,
              opacity: missionInView.visible ? 1 : 0,
              transform: missionInView.visible ? "translateX(0)" : "translateX(48px)",
              transition:"opacity .85s .15s ease, transform .85s .15s cubic-bezier(.22,1,.36,1)" }}>

              <div style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"24px" }}>
                <div style={{ width:"28px", height:"1px", background:"#C41E3A" }} />
                <span style={{ fontFamily:"var(--font-body)", fontSize:"10px", letterSpacing:".28em", textTransform:"uppercase", color:"#C41E3A" }}>Our Mission</span>
              </div>

              <h2 style={{ fontFamily:"var(--font-heading)", fontWeight:900, fontSize:"clamp(36px,4.2vw,58px)", lineHeight:1.0, color:"#111", letterSpacing:"-.03em", marginBottom:"6px" }}>
                We Make Your Art
              </h2>
              <h2 style={{ fontFamily:"var(--font-heading)", fontWeight:400, fontStyle:"italic", fontSize:"clamp(32px,3.8vw,52px)", lineHeight:1.05, color:"#C41E3A", letterSpacing:"-.02em", marginBottom:"24px" }}>
                Machine-Ready.
              </h2>

              <div style={{ width:"48px", height:"2px", background:"linear-gradient(90deg,#C41E3A,#D4AF37)", marginBottom:"24px" }} />

              <p style={{ fontFamily:"var(--font-body)", fontWeight:300, fontSize:"16px", lineHeight:1.9, color:"var(--text-body)", marginBottom:"18px" }}>
                DigiVector Hub was born from a simple belief: <strong style={{ fontWeight:600, color:"#111" }}>every piece of art deserves perfect fidelity</strong> — whether a logo stitched into a cap or a brand mark scaled to a billboard.
              </p>
              <p style={{ fontFamily:"var(--font-body)", fontWeight:300, fontSize:"16px", lineHeight:1.9, color:"var(--text-body)", marginBottom:"32px" }}>
                Our team has spent years mastering the technical side so your artwork goes from <strong style={{ fontWeight:600, color:"#111" }}>concept to production-ready file</strong> without a single stitch out of place.
              </p>

              {/* Feature list */}
              {[
                "All major machines — Brother, Janome, Bernina, Pfaff",
                "Any input format, including hand-drawn sketches",
                "Every file tested before delivery — zero errors",
              ].map((item, i) => (
                <div key={item} className="ab-feat-row" style={{ display:"flex", alignItems:"flex-start", gap:"12px", marginBottom:"14px",
                  opacity: missionInView.visible ? 1 : 0,
                  transform: missionInView.visible ? "translateX(0)" : "translateX(-16px)",
                  transition:`opacity .5s ${.45+i*.1}s ease, transform .5s ${.45+i*.1}s ease` }}>
                  <div className="ab-feat-icon" style={{ flexShrink:0, marginTop:"3px", width:"20px", height:"20px", background:"rgba(196,30,58,.07)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M1.5 5l2.5 2.5L8.5 2" stroke="#C41E3A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <span style={{ fontFamily:"var(--font-body)", fontWeight:400, fontSize:"14.5px", color:"#444", lineHeight:1.65 }}>{item}</span>
                </div>
              ))}

              <div style={{ marginTop:"32px" }}>
                <Link href="/#quote" style={{ textDecoration:"none" }}>
                  <button className="ab-btn-primary">
                    Get a Free Quote
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true"><path d="M2 6.5h9M6.5 2L11 6.5 6.5 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            VALUES
        ══════════════════════════════════════════════ */}
        <section className="ab-values-section" ref={valuesInView.ref} style={{ padding:"100px 0", background:"#fafaf9", position:"relative", overflow:"hidden" }}>
          <div aria-hidden="true" style={{ position:"absolute", top:0, left:0, right:0, height:"1.5px", background:"linear-gradient(90deg,transparent,#C41E3A 30%,#D4AF37 70%,transparent)" }} />
          <div aria-hidden="true" style={{ position:"absolute", bottom:0, left:0, right:0, height:"1.5px", background:"linear-gradient(90deg,transparent,#D4AF37 30%,#C41E3A 70%,transparent)" }} />

          {/* Spinning ring ambient */}
          <div aria-hidden="true" style={{ position:"absolute", bottom:"-80px", right:"-80px", width:"300px", height:"300px", border:"1px dashed rgba(212,175,55,.08)", borderRadius:"50%", animation:"ab-spin 50s linear infinite", pointerEvents:"none" }} />

          <div className="ab-container" style={{ maxWidth:"1320px", margin:"0 auto", padding:"0 40px" }}>
            {/* Header */}
            <div style={{ marginBottom:"64px",
              opacity: valuesInView.visible ? 1 : 0,
              transform: valuesInView.visible ? "translateY(0)" : "translateY(32px)",
              transition:"opacity .7s ease, transform .7s cubic-bezier(.22,1,.36,1)" }}>
              <div style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"16px" }}>
                <div style={{ width:"28px", height:"1px", background:"#C41E3A" }} />
                <span style={{ fontFamily:"var(--font-body)", fontSize:"10px", letterSpacing:".28em", textTransform:"uppercase", color:"#C41E3A" }}>What Drives Us</span>
              </div>
              <h2 style={{ fontFamily:"var(--font-heading)", fontWeight:900, fontSize:"clamp(36px,4.5vw,58px)", lineHeight:1.0, color:"#111", letterSpacing:"-.03em" }}>
                Our Core <em style={{ color:"#C41E3A", fontWeight:400 }}>Values.</em>
              </h2>
              <div style={{ width:"48px", height:"2px", background:"linear-gradient(90deg,#C41E3A,#D4AF37)", marginTop:"18px" }} />
            </div>

            <div className="ab-val-grid" style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:"20px" }}>
              {VALUES.map((v, i) => (
                <div key={v.title} className="ab-val-card" style={{ background:"#fff", padding:"44px 40px", border:"1.5px solid #f0ece8",
                  opacity: valuesInView.visible ? 1 : 0,
                  transform: valuesInView.visible ? "translateY(0)" : "translateY(28px)",
                  transition:`opacity .65s ${i*.12}s ease, transform .65s ${i*.12}s cubic-bezier(.22,1,.36,1)` }}>

                  {/* Ghost number */}
                  <div style={{ fontFamily:"var(--font-heading)", fontWeight:900, fontSize:"64px", color:`${v.accent}09`, lineHeight:1, letterSpacing:"-.05em", marginBottom:"-12px" }}>{v.num}</div>
                  {/* Icon */}
                  <div style={{ marginBottom:"16px" }}>{v.icon}</div>
                  <h3 style={{ fontFamily:"var(--font-heading)", fontWeight:700, fontSize:"24px", color:"#111", letterSpacing:"-.01em", marginBottom:"12px" }}>{v.title}</h3>
                  <p style={{ fontFamily:"var(--font-body)", fontWeight:300, fontSize:"14.5px", color:"var(--text-secondary)", lineHeight:1.8 }}>{v.body}</p>
                  {/* Accent line — grows on hover via CSS only */}
                  <div className="ab-accent-line" style={{ marginTop:"24px", height:"1.5px", background:`linear-gradient(90deg,${v.accent},transparent)` }} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            TIMELINE
        ══════════════════════════════════════════════ */}
        <section className="ab-timeline-section" ref={timelineInView.ref} style={{ padding:"120px 0", background:"#fff" }}>
          <div className="ab-container" style={{ maxWidth:"960px", margin:"0 auto", padding:"0 40px" }}>
            {/* Header */}
            <div style={{ marginBottom:"72px",
              opacity: timelineInView.visible ? 1 : 0,
              transform: timelineInView.visible ? "translateY(0)" : "translateY(36px)",
              transition:"opacity .75s ease, transform .75s cubic-bezier(.22,1,.36,1)" }}>
              <div style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"18px" }}>
                <div style={{ width:"28px", height:"1px", background:"#C41E3A" }} />
                <span style={{ fontFamily:"var(--font-body)", fontSize:"10px", letterSpacing:".28em", textTransform:"uppercase", color:"#C41E3A" }}>Our Journey</span>
              </div>
              <h2 style={{ fontFamily:"var(--font-heading)", fontWeight:900, fontSize:"clamp(38px,4.8vw,64px)", lineHeight:.95, color:"#111", letterSpacing:"-.03em" }}>
                From a Single Digitizer<br /><em style={{ color:"#C41E3A", fontWeight:400 }}>to 2,000+ Designs.</em>
              </h2>
              <div style={{ width:"48px", height:"2px", background:"linear-gradient(90deg,#C41E3A,#D4AF37)", marginTop:"20px" }} />
            </div>

            {/* Timeline */}
            <div style={{ position:"relative" }}>
              {/* Center spine */}
              <div aria-hidden="true" className="ab-tl-spine" style={{ position:"absolute", left:"50%", top:0, bottom:0, width:"1.5px", transform:"translateX(-50%)", background:"linear-gradient(180deg,#C41E3A 0%,#D4AF37 50%,#C41E3A 100%)",
                opacity: timelineInView.visible ? 1 : 0, transition:"opacity .8s .25s ease" }} />

              {MILESTONES.map((m, i) => (
                <div key={m.year} className="ab-tl-row" style={{ display:"flex", alignItems:"center", gap:0, marginBottom: i < MILESTONES.length-1 ? "52px" : 0,
                  opacity: timelineInView.visible ? 1 : 0,
                  transform: timelineInView.visible ? "translateX(0)" : (i%2===0 ? "translateX(-24px)" : "translateX(24px)"),
                  transition:`opacity .65s ${i*.14}s ease, transform .65s ${i*.14}s cubic-bezier(.22,1,.36,1)` }}>

                  {/* Left */}
                  <div className="ab-tl-left" style={{ flex:1, textAlign:"right", paddingRight:"44px" }}>
                    {m.side === "left" && (
                      <>
                        <div style={{ fontFamily:"var(--font-heading)", fontWeight:900, fontSize:"30px", color:i%2===0?"#C41E3A":"#D4AF37", lineHeight:1, marginBottom:"8px" }}>{m.year}</div>
                        <p style={{ fontFamily:"var(--font-body)", fontWeight:300, fontSize:"14.5px", color:"var(--text-body)", lineHeight:1.7 }}>{m.event}</p>
                      </>
                    )}
                  </div>

                  {/* Dot */}
                  <div className="ab-tl-dot-wrap" style={{ flexShrink:0, zIndex:2 }}>
                    <div className="ab-tl-dot" style={{ width:"48px", height:"48px", border:`2px solid ${i%2===0?"#C41E3A":"#D4AF37"}`, background: i%2===0?"#C41E3A":"#fff", display:"flex", alignItems:"center", justifyContent:"center",
                      transform: timelineInView.visible ? "rotate(45deg) scale(1)" : "rotate(45deg) scale(0)",
                      transition:`transform .5s ${i*.14+.2}s cubic-bezier(.34,1.56,.64,1)` }}>
                      <span style={{ fontFamily:"var(--font-body)", fontSize:"9px", fontWeight:500, color: i%2===0?"#fff":"#D4AF37", transform:"rotate(-45deg)", letterSpacing:".04em" }}>{m.year.slice(2)}</span>
                    </div>
                  </div>

                  {/* Right */}
                  <div className="ab-tl-right" style={{ flex:1, textAlign:"left", paddingLeft:"44px" }}>
                    {m.side === "right" && (
                      <>
                        <div style={{ fontFamily:"var(--font-heading)", fontWeight:900, fontSize:"30px", color:i%2===0?"#C41E3A":"#D4AF37", lineHeight:1, marginBottom:"8px" }}>{m.year}</div>
                        <p style={{ fontFamily:"var(--font-body)", fontWeight:300, fontSize:"14.5px", color:"var(--text-body)", lineHeight:1.7 }}>{m.event}</p>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            CTA BANNER
        ══════════════════════════════════════════════ */}
        <section className="ab-cta-section" ref={ctaInView.ref} style={{ padding:"130px 40px", background:"#fff", position:"relative", overflow:"hidden" }}>
          {/* Dot grid */}
          <div aria-hidden="true" style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(circle,rgba(196,30,58,.05) 1px,transparent 1px)", backgroundSize:"32px 32px", pointerEvents:"none" }} />
          {/* Spinning ring ambient */}
          <div aria-hidden="true" style={{ position:"absolute", bottom:"-100px", right:"-100px", width:"440px", height:"440px", border:"1px dashed rgba(196,30,58,.07)", borderRadius:"50%", animation:"ab-spin 60s linear infinite", pointerEvents:"none" }} />
          <div aria-hidden="true" style={{ position:"absolute", top:"-80px", left:"-80px", width:"280px", height:"280px", border:"1px dashed rgba(212,175,55,.06)", borderRadius:"50%", animation:"ab-spincw 40s linear infinite", pointerEvents:"none" }} />

          <div style={{ maxWidth:"760px", margin:"0 auto", textAlign:"center", position:"relative", zIndex:2,
            opacity: ctaInView.visible ? 1 : 0,
            transform: ctaInView.visible ? "translateY(0)" : "translateY(36px)",
            transition:"opacity .8s ease, transform .8s cubic-bezier(.22,1,.36,1)" }}>

            <div style={{ display:"inline-flex", alignItems:"center", gap:"12px", marginBottom:"28px" }}>
              <div style={{ width:"28px", height:"1px", background:"#C41E3A" }} />
              <span style={{ fontFamily:"var(--font-body)", fontSize:"10px", letterSpacing:".28em", textTransform:"uppercase", color:"#C41E3A" }}>Ready to Start</span>
              <div style={{ width:"28px", height:"1px", background:"#C41E3A" }} />
            </div>

            <h2 style={{ fontFamily:"var(--font-heading)", fontWeight:900, fontSize:"clamp(42px,6vw,78px)", lineHeight:.95, color:"#111", letterSpacing:"-.03em", marginBottom:"8px" }}>
              Let's Turn Your Art
            </h2>
            <h2 style={{ fontFamily:"var(--font-heading)", fontWeight:400, fontStyle:"italic", fontSize:"clamp(36px,5vw,68px)", lineHeight:1.05, color:"#C41E3A", letterSpacing:"-.02em", marginBottom:"28px" }}>
              Into Something Real.
            </h2>

            <div style={{ width:"48px", height:"2px", background:"linear-gradient(90deg,#C41E3A,#D4AF37)", margin:"0 auto 28px" }} />

            <p style={{ fontFamily:"var(--font-body)", fontWeight:300, fontSize:"16.5px", color:"var(--text-secondary)", lineHeight:1.85, maxWidth:"520px", margin:"0 auto 44px" }}>
              Upload your artwork and get a digitized or vectorized file back within 24 hours. Embroidery from {PRICING_FROM.embroidery} {PRICING_FROM.embroideryUnit} · vector art from {PRICING_FROM.vector}.
            </p>

            <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:"14px", flexWrap:"wrap" }}>
              <Link href="/#quote" style={{ textDecoration:"none" }}>
                <button className="ab-btn-primary" style={{ padding:"17px 44px", fontSize:"12px" }}>
                  Get a Free Quote
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2 7h10M7.5 2.5L12 7l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
              </Link>
              <Link href="/contact-us" style={{ textDecoration:"none" }}>
                <button className="ab-btn-outline" style={{ padding:"16px 36px" }}>Contact Us</button>
              </Link>
            </div>

            {/* Trust row */}
            <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:"20px", marginTop:"36px", flexWrap:"wrap" }}>
              {["No hidden fees","100% satisfaction guarantee","24h delivery"].map((t, i) => (
                <span key={t} style={{ display:"flex", alignItems:"center", gap:"7px" }}>
                  <span style={{ width:"4px", height:"4px", background:"#C41E3A", borderRadius:"50%", flexShrink:0 }} />
                  <span style={{ fontFamily:"var(--font-body)", fontSize:"10px", color:"var(--text-caption)", letterSpacing:".1em" }}>{t}</span>
                  {i < 2 && <span style={{ color:"#e0e0e0" }}>·</span>}
                </span>
              ))}
            </div>
          </div>
        </section>

      </main>
    </>
  );
}