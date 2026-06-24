"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// ── Data ──────────────────────────────────────────────────────────────
const STATS = [
  { value: 2000, suffix: "+", label: "Files Completed",    color: "#C41E3A" },
  { value: 98,   suffix: "%", label: "Client Satisfaction", color: "#B8932A" },
  { value: 24,   suffix: "H", label: "Turnaround",          color: "#C41E3A" },
  { value: 500,  suffix: "+", label: "Businesses Served",   color: "#B8932A" },
] as const;

const PILLS = [
  "Embroidery Digitizing","Vector Conversion","Custom Patches",
  "24-Hour Turnaround","All Major Formats","From $10","Free Revisions","California Team",
] as const;

const FORMAT_TAGS = ["DST", "PES", "JEF", "VP3", "AI", "SVG"] as const;

// ── Typewriter ─────────────────────────────────────────────────────────
function Typewriter({ phrases }: { phrases: string[] }) {
  const [idx, setIdx]  = useState(0);
  const [text, setText] = useState("");
  const [del, setDel]   = useState(false);
  useEffect(() => {
    const full = phrases[idx];
    let t: ReturnType<typeof setTimeout>;
    if (!del && text.length < full.length)        t = setTimeout(() => setText(full.slice(0, text.length + 1)), 52);
    else if (!del && text.length === full.length) t = setTimeout(() => setDel(true), 2600);
    else if (del && text.length > 0)              t = setTimeout(() => setText(text.slice(0, -1)), 28);
    else { setDel(false); setIdx(i => (i + 1) % phrases.length); }
    return () => clearTimeout(t);
  }, [text, del, idx, phrases]);
  return (
    <span style={{ color: "#C41E3A" }}>
      {text}
      <span aria-hidden="true" style={{ borderRight: "2px solid #C41E3A", marginLeft: 2, animation: "cur_blink 0.9s step-end infinite" }} />
    </span>
  );
}

// ── Counter ──────────────────────────────────────────────────────────
function Counter({ value, suffix, trigger }: { value: number; suffix: string; trigger: boolean }) {
  const [n, setN] = useState(0);
  const done = useRef(false);
  useEffect(() => {
    if (!trigger || done.current) return;
    done.current = true;
    let cur = 0; const inc = value / 70;
    const id = setInterval(() => {
      cur += inc;
      if (cur >= value) { setN(value); clearInterval(id); }
      else setN(Math.floor(cur));
    }, 18);
    return () => clearInterval(id);
  }, [trigger, value]);
  return <>{n.toLocaleString()}{suffix}</>;
}

// ── InView ────────────────────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect(); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible: v };
}

// ── Hero showcase image ───────────────────────────────────────────────
function HeroVisual() {
  return (
    <div className="h-hero-visual" style={{ width: "100%", position: "relative" }}>
      <div style={{ position: "relative" }}>
        <div aria-hidden="true" style={{ position: "absolute", top: 16, left: 16, right: -16, bottom: -16, border: "1.5px solid rgba(196,30,58,0.12)", zIndex: 0, pointerEvents: "none" }} />
        <div aria-hidden="true" style={{ position: "absolute", top: 8, left: 8, right: -8, bottom: -8, border: "1px solid rgba(212,175,55,0.12)", zIndex: 0, pointerEvents: "none" }} />
        <div aria-hidden="true" style={{ position: "absolute", top: -8, left: -8, width: 28, height: 28, borderTop: "3px solid #D4AF37", borderLeft: "3px solid #D4AF37", zIndex: 4 }} />
        <div aria-hidden="true" style={{ position: "absolute", bottom: -24, right: -24, width: 28, height: 28, borderBottom: "3px solid #C41E3A", borderRight: "3px solid #C41E3A", zIndex: 4 }} />

        <div style={{ position: "relative", zIndex: 2, overflow: "hidden", background: "#fff", boxShadow: "0 28px 72px rgba(17,17,17,0.10)" }}>
          <Image
            src="/emb14.png"
            alt="Embroidery digitizing sample by DigiVector Hub"
            width={640}
            height={640}
            priority
            style={{ width: "100%", height: "auto", display: "block", objectFit: "cover" }}
          />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "22px 24px", background: "linear-gradient(0deg, rgba(10,8,6,0.90) 0%, transparent 100%)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <div style={{ width: 22, height: 1, background: "#D4AF37" }} />
              <span style={{ fontFamily: "var(--font-body)", fontSize: 9, letterSpacing: "0.26em", textTransform: "uppercase", color: "rgba(255,255,255,0.78)" }}>
                Embroidery Digitizing Sample
              </span>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {FORMAT_TAGS.map((tag, i) => (
                <span
                  key={tag}
                  style={{
                    padding: "5px 11px",
                    fontFamily: "var(--font-body)",
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    color: "#fff",
                    background: "rgba(255,255,255,0.08)",
                    border: `1px solid ${i % 2 === 0 ? "rgba(196,30,58,0.45)" : "rgba(212,175,55,0.45)"}`,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {[
          { val: "$10", sub: "Most jobs from", style: { top: "-4%", left: "6%" } },
          { val: "24h", sub: "Turnaround", style: { top: "42%", right: "-5%" } },
          { val: "FREE", sub: "Revisions", style: { bottom: "14%", left: "-4%" } },
        ].map((b) => (
          <div
            key={b.val}
            style={{
              position: "absolute",
              zIndex: 5,
              padding: "10px 14px",
              minWidth: 76,
              textAlign: "center",
              background: "#fff",
              border: "1px solid #eee",
              boxShadow: "0 10px 32px rgba(0,0,0,0.08)",
              ...b.style,
            }}
          >
            <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 20, color: "#C41E3A", lineHeight: 1 }}>{b.val}</div>
            <div style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 8.5, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-caption)", marginTop: 4 }}>{b.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Subtle dot bg ─────────────────────────────────────────────────────
function DotBg() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const ctx = cv.getContext("2d"); if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const setup = () => {
      cv.width = cv.offsetWidth * dpr; cv.height = cv.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const w = cv.offsetWidth, h = cv.offsetHeight;
      ctx.clearRect(0, 0, w, h);
      for (let x = 0; x < w; x += 28) {
        for (let y = 0; y < h; y += 28) {
          ctx.beginPath(); ctx.arc(x, y, 0.9, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(196,30,58,0.055)"; ctx.fill();
        }
      }
    };
    setup();
    const ro = new ResizeObserver(setup); ro.observe(cv);
    return () => ro.disconnect();
  }, []);
  return <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />;
}

// ── Main Hero ──────────────────────────────────────────────────────────
export default function HeroSection() {
  const stats = useInView(0.15);

  return (
    <>
      <style>{`
        *,*::before,*::after{box-sizing:border-box}
        @keyframes cur_blink{0%,100%{opacity:1}50%{opacity:0}}
        @keyframes h_up{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
        @keyframes h_glow{0%,100%{opacity:.45}50%{opacity:.85}}
        @keyframes h_topbar{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
        @keyframes h_shim{from{transform:translateX(-110%) skewX(-14deg)}to{transform:translateX(260%) skewX(-14deg)}}
        @keyframes h_pillscroll{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
        @keyframes h_dot{0%,100%{opacity:.25;transform:scale(1)}50%{opacity:.9;transform:scale(1.8)}}
        .h_shimbtn:hover .h_shim{animation:h_shim 0.65s ease forwards}
        .h_pill_track{display:flex;gap:0;animation:h_pillscroll 30s linear infinite;white-space:nowrap}
        .h_pill_track:hover{animation-play-state:paused}
        @media(max-width:1100px){
          .h_grid{flex-direction:column!important;gap:40px!important}
          .h_visual{width:100%!important;max-width:520px!important;height:auto!important;flex:none!important;margin:0 auto!important}
        }
        @media(max-width:640px){.h_statsgrid{grid-template-columns:1fr 1fr!important}.h_ctas{flex-direction:column!important;align-items:stretch!important}}
        @media(prefers-reduced-motion:reduce){.h_pill_track{animation:none!important}*{animation:none!important;transition:none!important}}
      `}</style>

      <section aria-label="Hero" id="main-content" style={{ position: "relative", background: "#fff", overflow: "hidden" }}>

        <div style={{ height: 3, background: "linear-gradient(90deg,#C41E3A,#D4AF37,#8B3A8B,#C41E3A)", backgroundSize: "300% 300%", animation: "h_topbar 6s ease infinite" }} />

        <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <DotBg />
          <div style={{ position: "absolute", top: "-18%", left: "-10%", width: "60%", height: "80%", background: "radial-gradient(ellipse at 30% 35%,rgba(196,30,58,0.055) 0%,transparent 60%)", animation: "h_glow 8s ease-in-out infinite" }} />
          <div style={{ position: "absolute", top: "-8%", right: "-12%", width: "55%", height: "70%", background: "radial-gradient(ellipse at 70% 30%,rgba(212,175,55,0.05) 0%,transparent 58%)", animation: "h_glow 10s 2.5s ease-in-out infinite" }} />
          {([["#C41E3A", 0, 0], ["#D4AF37", 96, 0], ["#C41E3A", 0, 96], ["#D4AF37", 96, 96]] as const).map(([col, lx, ty], i) => (
            <div key={i} style={{ position: "absolute", left: `${lx}%`, top: `${ty}%`, width: 7, height: 7, borderRadius: "50%", background: col, transform: "translate(-50%,-50%)", animation: `h_dot ${2 + i * 0.5}s ${i * 0.4}s ease-in-out infinite` }} />
          ))}
        </div>

        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "118px 28px 72px", position: "relative", zIndex: 2 }}>
          <div className="h_grid" style={{ display: "flex", alignItems: "center", gap: 56 }}>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ animation: "h_up 0.5s 0.05s both ease-out", marginBottom: 22 }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "5px 16px", border: "1px solid rgba(196,30,58,0.2)", background: "rgba(196,30,58,0.03)", fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 10.5, letterSpacing: "0.2em", textTransform: "uppercase", color: "#C41E3A" }}>
                  <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#C41E3A", animation: "h_dot 2s ease-in-out infinite" }} />
                  Embroidery & Vector Studio, Fremont, CA
                </span>
              </div>

              <h1 style={{ animation: "h_up 0.65s 0.1s both ease-out", margin: "0 0 6px" }}>
                <span style={{ display: "block", fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "clamp(44px,5.4vw,82px)", lineHeight: 0.98, color: "#0d0d0d", letterSpacing: "-0.032em" }}>
                  Send Us Your Art.
                </span>
                <span style={{ display: "block", fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "clamp(44px,5.4vw,82px)", lineHeight: 1.0, letterSpacing: "-0.032em", minHeight: "1.05em", marginTop: 6 }}>
                  <Typewriter phrases={["We digitize it.", "We vectorize it.", "We patch it.", "Back in 24 hours."]} />
                </span>
              </h1>

              <div style={{ animation: "h_up 0.5s 0.25s both ease-out", display: "flex", alignItems: "center", gap: 10, margin: "22px 0" }}>
                <div style={{ height: 2, width: 40, background: "linear-gradient(90deg,#C41E3A,#D4AF37)" }} />
                <div style={{ height: 1, flex: 1, maxWidth: 80, background: "rgba(196,30,58,0.12)" }} />
              </div>

              <p style={{ animation: "h_up 0.65s 0.32s both ease-out", fontFamily: "var(--font-body)", fontWeight: 400, fontSize: 17, lineHeight: 1.9, color: "var(--text-body)", maxWidth: 490, letterSpacing: "0.01em", marginBottom: 34 }}>
                We work with screen printers, apparel shops, sports teams, and promo companies that need embroidery files, vector art, or patch-ready designs. Most jobs start at <strong style={{ fontWeight: 700, color: "#0d0d0d" }}>$10</strong>. Revisions are always free. We send your files in the exact formats your machine already uses.
              </p>

              <div className="h_ctas" style={{ animation: "h_up 0.65s 0.4s both ease-out", display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", marginBottom: 40 }}>
                <Link href="/#quote" style={{ textDecoration: "none" }}>
                  <button type="button" className="h_shimbtn"
                    style={{ position: "relative", overflow: "hidden", display: "inline-flex", alignItems: "center", gap: 9, padding: "14px 32px", background: "#C41E3A", color: "#fff", border: "none", cursor: "pointer", fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 11.5, letterSpacing: "0.15em", textTransform: "uppercase", boxShadow: "0 6px 28px rgba(196,30,58,0.28)", transition: "background 0.2s,transform 0.18s,box-shadow 0.2s" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "#a01830"; (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 14px 38px rgba(196,30,58,0.38)"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "#C41E3A"; (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 6px 28px rgba(196,30,58,0.28)"; }}>
                    <span className="h_shim" aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, width: "32%", height: "100%", background: "rgba(255,255,255,0.18)", transform: "translateX(-110%) skewX(-14deg)", pointerEvents: "none" }} />
                    <span style={{ position: "relative" }}>Request a Quote</span>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" style={{ position: "relative" }}><path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </button>
                </Link>
                <Link href="/#services" style={{ textDecoration: "none" }}>
                  <button type="button"
                    style={{ display: "inline-flex", alignItems: "center", gap: 7, padding: "13px 26px", background: "transparent", color: "#1a1a1a", border: "1.5px solid #1a1a1a", cursor: "pointer", fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 11.5, letterSpacing: "0.12em", textTransform: "uppercase", transition: "border-color 0.18s,color 0.18s" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "#C41E3A"; (e.currentTarget as HTMLButtonElement).style.color = "#C41E3A"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "#1a1a1a"; (e.currentTarget as HTMLButtonElement).style.color = "#1a1a1a"; }}>
                    View Services
                  </button>
                </Link>
                <Link href="/contact-us" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 5, fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 11.5, letterSpacing: "0.06em", color: "var(--text-muted)", transition: "color 0.18s" }}
                  onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = "#C41E3A"}
                  onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = "var(--text-muted)"}>
                  Contact Us
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M2 5h6M5 2l3 3-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </Link>
              </div>

              <div style={{ animation: "h_up 0.65s 0.5s both ease-out", display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
                {[{ v: "98%", l: "Satisfaction" }, { v: "500+", l: "Clients" }, { v: "24h", l: "Turnaround" }].map((s, i) => (
                  <div key={i} style={{ padding: "9px 16px", border: "1px solid #eee", background: "#fafafa", textAlign: "center", minWidth: 82 }}>
                    <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 20, color: "#C41E3A", lineHeight: 1 }}>{s.v}</div>
                    <div style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-caption)", marginTop: 3 }}>{s.l}</div>
                  </div>
                ))}
                <div style={{ width: 1, height: 28, background: "#e8e8e8" }} />
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true"><circle cx="6.5" cy="6.5" r="5.5" stroke="#C41E3A" strokeWidth="1.2" /><path d="M6.5 3.5v3l2 1.5" stroke="#C41E3A" strokeWidth="1.2" strokeLinecap="round" /></svg>
                  <span style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "var(--text-secondary)", fontWeight: 400 }}>Fremont, California. Mon–Sat</span>
                </div>
              </div>
            </div>

            <div className="h_visual" style={{ flex: "0 0 480px", width: 480, position: "relative", zIndex: 1, animation: "h_up 0.7s 0.18s both ease-out" }}>
              <HeroVisual />
            </div>

          </div>
        </div>

        <div style={{ position: "relative", zIndex: 2, borderTop: "1px solid #eee", background: "#fafafa", overflow: "hidden", padding: "12px 0" }}>
          <div style={{ display: "flex", overflow: "hidden" }}>
            <div className="h_pill_track">
              {[...PILLS, ...PILLS, ...PILLS, ...PILLS].map((p, i) => (
                <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 9, padding: "0 26px", fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "#444", flexShrink: 0 }}>
                  <span style={{ width: 3.5, height: 3.5, borderRadius: "50%", background: i % 2 === 0 ? "#C41E3A" : "#B8932A" }} />
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div ref={stats.ref} style={{ position: "relative", zIndex: 2, background: "#fff", borderTop: "1px solid #eee" }}>
          <div className="h_statsgrid" style={{ maxWidth: 1320, margin: "0 auto", padding: "0 28px", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 1, background: "#eee" }}>
            {STATS.map((s, i) => (
              <div key={s.label} style={{ background: "#fff", padding: "30px 20px", textAlign: "center", opacity: stats.visible ? 1 : 0, transform: stats.visible ? "translateY(0)" : "translateY(18px)", transition: `opacity 0.55s ${i * 0.1}s ease,transform 0.55s ${i * 0.1}s ease` }}>
                <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "clamp(34px,3.5vw,50px)", color: s.color, lineHeight: 1, letterSpacing: "-0.025em" }}>
                  <Counter value={s.value} suffix={s.suffix} trigger={stats.visible} />
                </div>
                <div style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--text-caption)", marginTop: 8 }}>{s.label}</div>
                <div style={{ margin: "10px auto 0", height: 1.5, background: s.color, width: stats.visible ? "34px" : "0", transition: `width 0.7s ${i * 0.1 + 0.28}s ease` }} />
              </div>
            ))}
          </div>
        </div>

      </section>
    </>
  );
}
