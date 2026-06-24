"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useCallback } from "react";

// ── Data ──────────────────────────────────────────────────────────────
const STATS = [
  { value: 2000, suffix: "+", label: "Designs Delivered", color: "#C41E3A" },
  { value: 98,   suffix: "%", label: "Satisfaction Rate",  color: "#D4AF37" },
  { value: 24,   suffix: "H", label: "Turnaround",         color: "#C41E3A" },
  { value: 500,  suffix: "+", label: "Happy Clients",      color: "#D4AF37" },
] as const;

const PILLS = [
  "Embroidery Digitizing","Vector Art Conversion","Custom Patches",
  "24h Delivery","All Machine Formats","From $5","Free Revisions","USA-Based Studio",
] as const;

// ── Typewriter ─────────────────────────────────────────────────────────
function Typewriter({ phrases }: { phrases: string[] }) {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const full = phrases[idx];
    let t: ReturnType<typeof setTimeout>;
    if (!del && text.length < full.length)        t = setTimeout(() => setText(full.slice(0, text.length + 1)), 55);
    else if (!del && text.length === full.length) t = setTimeout(() => setDel(true), 2800);
    else if (del && text.length > 0)              t = setTimeout(() => setText(text.slice(0, -1)), 32);
    else { setDel(false); setIdx(i => (i + 1) % phrases.length); }
    return () => clearTimeout(t);
  }, [text, del, idx, phrases]);
  return (
    <span style={{ color: "#C41E3A" }}>
      {text}
      <span aria-hidden="true" style={{ borderRight: "3px solid #C41E3A", marginLeft: 3, animation: "h_blink 0.9s step-end infinite" }} />
    </span>
  );
}

// ── Counter ─────────────────────────────────────────────────────────────
function Counter({ value, suffix, trigger }: { value: number; suffix: string; trigger: boolean }) {
  const [n, setN] = useState(0);
  const done = useRef(false);
  useEffect(() => {
    if (!trigger || done.current) return;
    done.current = true;
    let cur = 0;
    const inc = value / 60;
    const id = setInterval(() => {
      cur += inc;
      if (cur >= value) { setN(value); clearInterval(id); }
      else setN(Math.floor(cur));
    }, 20);
    return () => clearInterval(id);
  }, [trigger, value]);
  return <>{n.toLocaleString()}{suffix}</>;
}

// ── InView ──────────────────────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible: v };
}

// ── Thread Canvas BG ──────────────────────────────────────────────────
function ThreadCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const ani = useRef<number>(0);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const cx = cv.getContext("2d"); if (!cx) return;
    const dpr = window.devicePixelRatio || 1;
    const rsz = () => {
      cv.width  = cv.offsetWidth  * dpr;
      cv.height = cv.offsetHeight * dpr;
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    rsz();
    const ro = new ResizeObserver(rsz); ro.observe(cv);
    const W = () => cv.offsetWidth, H = () => cv.offsetHeight;
    const reduced = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    type T = { pts: { x: number; y: number }[]; col: string; w: number; d: number; s: number; o: number };
    const mk = (): T[] => Array.from({ length: 14 }, (_, i) => {
      const pts: { x: number; y: number }[] = [];
      let x = Math.random() * W(), y = Math.random() * H() * .9;
      for (let j = 0; j < 7; j++) {
        x += (Math.random() - .3) * W() * .18;
        y += (Math.random() - .2) * H() * .12;
        pts.push({ x, y });
      }
      return { pts, col: ["rgba(196,30,58,", "rgba(212,175,55,"][i % 2], w: Math.random() * .9 + .4, d: 5 + Math.random() * 9, s: .3 + Math.random() * .7, o: Math.random() * 20 };
    });
    let threads = mk(), t = 0;
    const draw = () => {
      const w = W(), h = H();
      cx.clearRect(0, 0, w, h);
      for (let x = 0; x < w; x += 32)
        for (let y = 0; y < h; y += 32) {
          cx.beginPath();
          cx.arc(x + Math.sin(t + y * .02) * 2, y + Math.cos(t + x * .02) * 2, .7, 0, Math.PI * 2);
          cx.fillStyle = `rgba(196,30,58,${.028 + Math.sin(t + x * .01) * .012})`;
          cx.fill();
        }
      if (!reduced) {
        threads.forEach((th, i) => {
          if (th.pts.length < 2) return;
          cx.beginPath();
          cx.moveTo(th.pts[0].x, th.pts[0].y);
          for (let j = 1; j < th.pts.length; j++) {
            const p = th.pts[j - 1], c = th.pts[j];
            cx.quadraticCurveTo((p.x + c.x) / 2 + (c.y - p.y) * .15, (p.y + c.y) / 2 - (c.x - p.x) * .15, c.x, c.y);
          }
          cx.strokeStyle = `${th.col}${.09 + Math.sin(t + i * .7) * .04})`;
          cx.lineWidth = th.w;
          cx.setLineDash([th.d, th.d * 1.4]);
          cx.lineDashOffset = -(th.o + t * th.s * 42);
          cx.lineCap = "round";
          cx.stroke();
          cx.setLineDash([]);
        });
        t += .011;
        ani.current = requestAnimationFrame(draw);
      }
    };
    draw();
    const onR = () => { threads = mk(); };
    window.addEventListener("resize", onR);
    return () => { cancelAnimationFrame(ani.current); ro.disconnect(); window.removeEventListener("resize", onR); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />;
}

// ── PREMIUM 3D VISUAL — Embroidery Scene ──────────────────────────────
function svgCoord(value: number) {
  return Number(value.toFixed(2));
}

function EmbroideryVisual() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [hov, setHov] = useState(false);

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const r = wrapRef.current?.getBoundingClientRect(); if (!r) return;
    setMouse({
      x: ((e.clientX - r.left) / r.width  - 0.5) * 20,
      y: ((e.clientY - r.top)  / r.height - 0.5) * 14,
    });
  }, []);

  return (
    <div
      ref={wrapRef}
      onMouseMove={onMove}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => { setHov(false); setMouse({ x: 0, y: 0 }); }}
      aria-hidden="true"
      style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}
    >
      {/* 3D parallax tilt wrapper */}
      <div style={{
        position: "relative",
        width: 440, height: 480,
        transform: `perspective(1000px) rotateX(${-mouse.y}deg) rotateY(${mouse.x}deg)`,
        transition: hov ? "transform 0.1s ease-out" : "transform 0.6s cubic-bezier(0.23,1,0.32,1)",
        transformStyle: "preserve-3d",
      }}>

        {/* ══ MAIN EMBROIDERY HOOP SVG ══ */}
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -54%)", zIndex: 5 }}>
          <svg width="320" height="320" viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              {/* Wooden hoop gradient */}
              <radialGradient id="wood_outer" cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#D4A853"/>
                <stop offset="35%" stopColor="#B8832A"/>
                <stop offset="70%" stopColor="#8B5E1E"/>
                <stop offset="100%" stopColor="#6B4515"/>
              </radialGradient>
              {/* Inner wood ring */}
              <radialGradient id="wood_inner" cx="45%" cy="38%" r="60%">
                <stop offset="0%" stopColor="#C49830"/>
                <stop offset="50%" stopColor="#9B7020"/>
                <stop offset="100%" stopColor="#7A5518"/>
              </radialGradient>
              {/* Fabric linen */}
              <pattern id="linen" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
                <rect width="8" height="8" fill="#F0E8D8"/>
                <line x1="0" y1="0" x2="0" y2="8" stroke="#D8CDBA" strokeWidth="0.6"/>
                <line x1="4" y1="0" x2="4" y2="8" stroke="#E4D9C8" strokeWidth="0.3"/>
                <line x1="0" y1="0" x2="8" y2="0" stroke="#D8CDBA" strokeWidth="0.6"/>
                <line x1="0" y1="4" x2="8" y2="4" stroke="#E4D9C8" strokeWidth="0.3"/>
              </pattern>
              {/* Clip to circle */}
              <clipPath id="hoop_clip">
                <circle cx="160" cy="160" r="128"/>
              </clipPath>
              {/* Drop shadow */}
              <filter id="hoop_shadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="12" stdDeviation="18" floodColor="rgba(0,0,0,0.22)"/>
              </filter>
              <filter id="soft_shadow" x="-30%" y="-30%" width="160%" height="160%">
                <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="rgba(0,0,0,0.15)"/>
              </filter>
            </defs>

            {/* Outer wood hoop ring */}
            <circle cx="160" cy="160" r="155" fill="url(#wood_outer)" filter="url(#hoop_shadow)"/>
            {/* Wood grain lines */}
            {[0,30,60,90,120,150,180,210,240,270,300,330].map(a => {
              const rad = a * Math.PI / 180;
              const cos = Math.cos(rad), sin = Math.sin(rad);
              return (
                <line key={a}
                  x1={svgCoord(160 + cos * 130)} y1={svgCoord(160 + sin * 130)}
                  x2={svgCoord(160 + cos * 155)} y2={svgCoord(160 + sin * 155)}
                  stroke="rgba(255,255,255,0.08)" strokeWidth="1.5"/>
              );
            })}
            {/* Inner ring separator */}
            <circle cx="160" cy="160" r="132" fill="none" stroke="rgba(0,0,0,0.25)" strokeWidth="2"/>
            <circle cx="160" cy="160" r="130" fill="url(#wood_inner)"/>
            <circle cx="160" cy="160" r="128" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5"/>
            {/* Hoop shine arc */}
            <path d="M 60 100 A 110 110 0 0 1 260 100" stroke="rgba(255,255,255,0.18)" strokeWidth="4" strokeLinecap="round" fill="none"/>

            {/* Fabric inside */}
            <circle cx="160" cy="160" r="128" fill="url(#linen)" clipPath="url(#hoop_clip)"/>
            {/* Fabric inner shadow */}
            <circle cx="160" cy="160" r="128" fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth="8" clipPath="url(#hoop_clip)"/>

            {/* ══ EMBROIDERED DESIGN — Rose with stems ══ */}
            <g clipPath="url(#hoop_clip)">
              {/* Stems */}
              <path d="M160 230 Q155 200 158 175" stroke="#4a7c3f" strokeWidth="3" strokeLinecap="round" fill="none"/>
              <path d="M158 175 Q148 165 140 155" stroke="#4a7c3f" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
              <path d="M158 190 Q170 182 178 172" stroke="#4a7c3f" strokeWidth="2" strokeLinecap="round" fill="none"/>

              {/* Leaf left */}
              <path d="M158 175 Q140 160 135 148 Q145 152 158 175" fill="#5a8f50" stroke="#4a7c3f" strokeWidth="0.8"/>
              {/* Leaf right */}
              <path d="M158 190 Q178 178 182 166 Q172 172 158 190" fill="#5a8f50" stroke="#4a7c3f" strokeWidth="0.8"/>

              {/* Rose petals - outer layer */}
              <path d="M160 155 Q145 140 140 125 Q155 130 160 155" fill="#C41E3A" stroke="#9B1530" strokeWidth="0.8" strokeLinejoin="round"/>
              <path d="M160 155 Q175 140 180 125 Q165 130 160 155" fill="#C41E3A" stroke="#9B1530" strokeWidth="0.8"/>
              <path d="M160 155 Q130 148 120 135 Q135 145 160 155" fill="#D4244A" stroke="#9B1530" strokeWidth="0.8"/>
              <path d="M160 155 Q190 148 200 135 Q185 145 160 155" fill="#D4244A" stroke="#9B1530" strokeWidth="0.8"/>
              <path d="M160 155 Q132 165 125 180 Q138 168 160 155" fill="#B81A33" stroke="#9B1530" strokeWidth="0.8"/>
              <path d="M160 155 Q188 165 195 180 Q182 168 160 155" fill="#B81A33" stroke="#9B1530" strokeWidth="0.8"/>

              {/* Rose petals - inner layer */}
              <path d="M160 153 Q150 142 148 132 Q158 138 160 153" fill="#E8285A" stroke="#C41E3A" strokeWidth="0.6"/>
              <path d="M160 153 Q170 142 172 132 Q162 138 160 153" fill="#E8285A" stroke="#C41E3A" strokeWidth="0.6"/>
              <path d="M160 153 Q148 158 143 168 Q153 161 160 153" fill="#D92050" stroke="#C41E3A" strokeWidth="0.6"/>
              <path d="M160 153 Q172 158 177 168 Q167 161 160 153" fill="#D92050" stroke="#C41E3A" strokeWidth="0.6"/>

              {/* Rose center */}
              <circle cx="160" cy="153" r="12" fill="#8B0F1E" stroke="#6B0A16" strokeWidth="1"/>
              <circle cx="160" cy="153" r="7" fill="#A0141F"/>
              <circle cx="160" cy="153" r="3.5" fill="#C41E3A"/>
              {/* Center sheen */}
              <ellipse cx="157" cy="149" rx="4" ry="2.5" fill="rgba(255,255,255,0.2)" transform="rotate(-20,157,149)"/>

              {/* Gold embroidery border around design */}
              <path d="M160 100 Q200 105 220 140 Q228 158 220 178 Q205 210 160 218 Q115 210 100 178 Q92 158 100 140 Q120 105 160 100"
                fill="none" stroke="#D4AF37" strokeWidth="1.8" strokeDasharray="4 3" strokeLinecap="round"/>

              {/* Decorative gold corner stitches */}
              {[
                "M108 108 L118 108 L118 118",
                "M212 108 L202 108 L202 118",
                "M108 212 L118 212 L118 202",
                "M212 212 L202 212 L202 202",
              ].map((d, i) => (
                <path key={i} d={d} stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              ))}

              {/* Small decorative stitches */}
              {[
                [130,230],[160,234],[190,230],
              ].map(([x,y],i) => (
                <g key={i}>
                  <path d={`M${x-8} ${y} L${x} ${y-8} L${x+8} ${y}`} stroke="#D4AF37" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
                </g>
              ))}
            </g>

            {/* Metal screw/clasp at top */}
            <g transform="translate(160, 14)">
              {/* Clamp body */}
              <rect x="-16" y="-8" width="32" height="20" rx="4" fill="url(#wood_outer)" stroke="rgba(0,0,0,0.2)" strokeWidth="1"/>
              {/* Screw head */}
              <circle cx="0" cy="4" r="9" fill="linear-gradient(135deg,#e0e0e0,#aaa)" stroke="var(--text-muted)" strokeWidth="0.8"/>
              <circle cx="0" cy="4" r="9" fill="#d4d4d4"/>
              <circle cx="0" cy="4" r="9" fill="none" stroke="var(--text-caption)" strokeWidth="1"/>
              <line x1="-5" y1="4" x2="5" y2="4" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="0" y1="-1" x2="0" y2="9" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round"/>
            </g>
          </svg>
        </div>

        {/* ══ THREAD SPOOLS — 4 corners, floating ══ */}
        {/* Spool component */}
        {[
          { x: "-12%", y: "8%",   color: "#C41E3A", color2: "#9B1530", label: "RED",    delay: "0s",   dur: "5s"   },
          { x: "88%",  y: "8%",   color: "#D4AF37", color2: "#A07820", label: "GOLD",   delay: "0.7s", dur: "6s"   },
          { x: "-14%", y: "68%",  color: "#1a3a6c", color2: "#122855", label: "NAVY",   delay: "0.4s", dur: "4.5s" },
          { x: "90%",  y: "68%",  color: "#3a7a30", color2: "#2a5a22", label: "GREEN",  delay: "1.1s", dur: "5.5s" },
        ].map((sp, i) => (
          <div key={i} style={{
            position: "absolute",
            left: sp.x, top: sp.y,
            animation: `spool_float ${sp.dur} ${sp.delay} ease-in-out infinite`,
            zIndex: 10,
            filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.18))",
          }}>
            <svg width="48" height="60" viewBox="0 0 48 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Bottom flange */}
              <ellipse cx="24" cy="52" rx="20" ry="6" fill={sp.color2}/>
              <ellipse cx="24" cy="50" rx="20" ry="6" fill={sp.color}/>
              {/* Thread body */}
              <rect x="8" y="14" width="32" height="38" rx="2" fill={sp.color}/>
              {/* Thread wrap layers */}
              {[16,20,24,28,32,36,40,44].map((y, j) => (
                <rect key={j} x="8" y={y} width="32" height="2.5"
                  fill={j % 2 === 0 ? sp.color : sp.color2}
                  opacity="0.7"/>
              ))}
              {/* Cylinder highlight */}
              <rect x="10" y="14" width="6" height="38" rx="2" fill="rgba(255,255,255,0.12)"/>
              {/* Top flange */}
              <ellipse cx="24" cy="16" rx="20" ry="6" fill={sp.color2}/>
              <ellipse cx="24" cy="14" rx="20" ry="6" fill={sp.color}/>
              {/* Top highlight */}
              <ellipse cx="20" cy="12" rx="8" ry="2.5" fill="rgba(255,255,255,0.18)"/>
              {/* Label */}
              <text x="24" y="36" textAnchor="middle" fontSize="7" fontWeight="700"
                fontFamily="var(--font-body)" fill="rgba(255,255,255,0.85)" letterSpacing="0.5">{sp.label}</text>
            </svg>
            {/* Thread line to hoop */}
            <div style={{
              position: "absolute",
              top: 30, 
              ...(i < 2 ? { right: -28, width: 32 } : { right: -28, width: 32 }),
              height: 1,
              background: `linear-gradient(${i < 2 ? "90deg" : "90deg"}, ${sp.color}, transparent)`,
              opacity: 0.5,
              ...(i % 2 === 0 ? { right: -32, width: 36 } : { left: -32, width: 36 }),
            }}/>
          </div>
        ))}

        {/* ══ FORMAT TAGS — bottom floating ══ */}
        {[
          { label: "DST", x: "8%",  y: "91%", delay: "0s"   },
          { label: "PES", x: "30%", y: "96%", delay: "0.4s" },
          { label: "EMB", x: "54%", y: "93%", delay: "0.8s" },
          { label: "SVG", x: "76%", y: "89%", delay: "1.2s" },
        ].map((f, i) => (
          <div key={f.label} style={{
            position: "absolute",
            left: f.x, top: f.y,
            padding: "5px 12px",
            background: "#fff",
            border: `1.5px solid ${i % 2 === 0 ? "rgba(196,30,58,0.22)" : "rgba(212,175,55,0.28)"}`,
            boxShadow: "0 4px 16px rgba(0,0,0,0.09)",
            fontFamily: "var(--font-body)",
            fontWeight: 700, fontSize: 10.5,
            letterSpacing: "0.1em",
            color: "#222",
            animation: `spool_float 4.5s ${f.delay} ease-in-out infinite`,
            zIndex: 15,
            display: "flex", alignItems: "center", gap: 5,
          }}>
            <span style={{ width: 5, height: 5, borderRadius: "50%", background: i%2===0?"#C41E3A":"#D4AF37", display: "inline-block" }}/>
            {f.label}
          </div>
        ))}

        {/* ══ STAT BADGES ══ */}
        {[
          { val: "24h",  sub: "Turnaround",  x: "-6%",  y: "40%", delay: "0s"   },
          { val: "FREE", sub: "Revisions",   x: "86%",  y: "40%", delay: "0.6s" },
          { val: "$5",   sub: "Starting at", x: "38%",  y: "-5%", delay: "1.0s" },
        ].map(b => (
          <div key={b.val} style={{
            position: "absolute",
            left: b.x, top: b.y,
            padding: "10px 14px",
            background: "#fff",
            border: "1px solid #eee",
            boxShadow: "0 8px 28px rgba(0,0,0,0.09)",
            minWidth: 72, textAlign: "center",
            animation: `spool_float 5s ${b.delay} ease-in-out infinite`,
            zIndex: 20,
          }}>
            <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 22, color: "#C41E3A", lineHeight: 1, letterSpacing: "-0.02em" }}>{b.val}</div>
            <div style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-caption)", marginTop: 3 }}>{b.sub}</div>
          </div>
        ))}

        {/* Corner bracket marks */}
        {[
          { top: 0,    left: 0,    rot: 0   },
          { top: 0,    right: 0,   rot: 90  },
          { bottom: 0, right: 0,   rot: 180 },
          { bottom: 0, left: 0,    rot: 270 },
        ].map((pos, i) => (
          <div key={i} aria-hidden="true" style={{ position: "absolute", ...pos, width: 20, height: 20, zIndex: 1 }}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ transform: `rotate(${pos.rot}deg)` }}>
              <path d="M2 18 L2 2 L18 2" stroke={i%2===0?"rgba(196,30,58,0.35)":"rgba(212,175,55,0.3)"} strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Main Hero ──────────────────────────────────────────────────────────
export default function HeroSection() {
  const stats = useInView(0.15);

  return (
    <>
      <style>{`
        *,*::before,*::after{box-sizing:border-box;}

        @keyframes h_blink      { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes h_up         { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes h_glow       { 0%,100%{opacity:.55} 50%{opacity:1} }
        @keyframes h_topbar     { 0%,100%{background-position:0% 50%} 50%{background-position:100% 50%} }
        @keyframes h_shim       { from{transform:translateX(-110%) skewX(-12deg)} to{transform:translateX(260%) skewX(-12deg)} }
        @keyframes h_scanline   { 0%{transform:translateY(-100%);opacity:0} 10%{opacity:1} 90%{opacity:1} 100%{transform:translateY(200%);opacity:0} }
        @keyframes h_stardot    { 0%,100%{opacity:.3;transform:scale(1)} 50%{opacity:1;transform:scale(1.6)} }
        @keyframes h_pillscroll { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        @keyframes spool_float  {
          0%,100% { transform: translateY(0px) rotate(-1deg); }
          50%     { transform: translateY(-10px) rotate(1deg); }
        }

        .h_shimbtn:hover .h_shim { animation:h_shim 0.7s ease forwards; }
        .h_pill_track { display:flex; gap:0; animation:h_pillscroll 28s linear infinite; white-space:nowrap; }
        .h_pill_track:hover { animation-play-state:paused; }

        @media(max-width:1100px){ .h_grid{flex-direction:column!important;gap:48px!important;} .h_visual{width:100%!important;height:420px!important;flex:none!important;} }
        @media(max-width:640px) { .h_statsgrid{grid-template-columns:1fr 1fr!important;} .h_ctas{flex-direction:column!important;align-items:stretch!important;} }
        @media(prefers-reduced-motion:reduce){ .h_pill_track{animation:none!important;} *{animation:none!important;transition:none!important;} }
      `}</style>

      <section aria-label="Hero" id="main-content" style={{ position: "relative", background: "#fff", overflow: "hidden" }}>

        {/* Animated gradient top bar */}
        <div style={{ height: 3, background: "linear-gradient(90deg,#C41E3A,#D4AF37,#C41E3A)", backgroundSize: "200% 200%", animation: "h_topbar 4s ease infinite" }} />

        {/* BG */}
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle,rgba(196,30,58,0.05) 1px,transparent 1px)", backgroundSize: "28px 28px" }} />
          <div style={{ position: "absolute", top: "-12%", left: "-8%", width: "55%", height: "85%", background: "radial-gradient(ellipse at 30% 30%,rgba(196,30,58,0.08) 0%,transparent 62%)", animation: "h_glow 7s ease-in-out infinite" }} />
          <div style={{ position: "absolute", top: "-5%", right: "-10%", width: "50%", height: "70%", background: "radial-gradient(ellipse at 70% 25%,rgba(212,175,55,0.07) 0%,transparent 60%)", animation: "h_glow 9s 2s ease-in-out infinite" }} />
          <div style={{ position: "absolute", left: 0, right: 0, height: 1, background: "linear-gradient(90deg,transparent,rgba(196,30,58,0.22),rgba(212,175,55,0.15),transparent)", animation: "h_scanline 9s 1s ease-in-out infinite", pointerEvents: "none" }} />
          {[[2,2],[98,2],[2,98],[98,98]].map(([x,y],i) => (
            <div key={i} style={{ position:"absolute",left:`${x}%`,top:`${y}%`,width:6,height:6,borderRadius:"50%",background:i%2===0?"#C41E3A":"#D4AF37",animation:`h_stardot ${2+i*.5}s ${i*.4}s ease-in-out infinite` }} />
          ))}
        </div>
        <ThreadCanvas />

        {/* Content */}
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "128px 28px 80px", position: "relative", zIndex: 2 }}>
          <div className="h_grid" style={{ display: "flex", alignItems: "center", gap: 64 }}>

            {/* LEFT */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ animation: "h_up 0.55s 0.05s both ease-out", marginBottom: 24 }}>
                <span style={{ display:"inline-flex",alignItems:"center",gap:8,padding:"6px 18px",border:"1px solid rgba(196,30,58,0.22)",background:"rgba(196,30,58,0.04)",fontFamily:"var(--font-body)",fontWeight:600,fontSize:11,letterSpacing:"0.2em",textTransform:"uppercase",color:"#C41E3A" }}>
                  <span style={{ width:5,height:5,borderRadius:"50%",background:"#C41E3A",animation:"h_stardot 2s ease-in-out infinite" }} />
                  Premium Digitizing Studio · USA
                </span>
              </div>

              <h1 style={{ animation: "h_up 0.7s 0.12s both ease-out", margin: "0 0 8px" }}>
                <span style={{ display:"block",fontFamily:"var(--font-heading)",fontWeight:700,fontSize:"clamp(48px,5.8vw,88px)",lineHeight:0.98,color:"#111",letterSpacing:"-0.03em" }}>Your Art.</span>
                <span style={{ display:"block",fontFamily:"var(--font-heading)",fontWeight:700,fontSize:"clamp(48px,5.8vw,88px)",lineHeight:0.98,letterSpacing:"-0.03em",minHeight:"1.08em",marginTop:4 }}>
                  <Typewriter phrases={["Machine-Ready.","Stitch-Perfect.","Vector-Sharp.","Delivered in 24h."]} />
                </span>
              </h1>

              <div style={{ animation:"h_up 0.6s 0.28s both ease-out",width:56,height:2,background:"linear-gradient(90deg,#C41E3A,#D4AF37)",margin:"24px 0" }} />

              <p style={{ animation:"h_up 0.7s 0.36s both ease-out",fontFamily:"var(--font-body)",fontWeight:300,fontSize:17.5,lineHeight:1.85,color:"var(--text-body)",maxWidth:500,letterSpacing:"0.01em",marginBottom:36 }}>
                Embroidery digitizing, vector art & custom patches for brands, teams & apparel businesses. Starting at <strong style={{ fontWeight:700,color:"#111" }}>$5</strong> — free revisions, all machine formats.
              </p>

              <div className="h_ctas" style={{ animation:"h_up 0.7s 0.44s both ease-out",display:"flex",gap:14,flexWrap:"wrap",alignItems:"center",marginBottom:44 }}>
                <Link href="/#quote" style={{ textDecoration:"none" }}>
                  <button type="button" className="h_shimbtn"
                    style={{ position:"relative",overflow:"hidden",display:"inline-flex",alignItems:"center",gap:9,padding:"15px 34px",background:"#C41E3A",color:"#fff",border:"none",cursor:"pointer",fontFamily:"var(--font-body)",fontWeight:700,fontSize:12,letterSpacing:"0.15em",textTransform:"uppercase",boxShadow:"0 8px 32px rgba(196,30,58,0.32)",transition:"background 0.22s,transform 0.2s,box-shadow 0.22s" }}
                    onMouseEnter={e=>{e.currentTarget.style.background="#a01830";e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 16px 40px rgba(196,30,58,0.44)";}}
                    onMouseLeave={e=>{e.currentTarget.style.background="#C41E3A";e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="0 8px 32px rgba(196,30,58,0.32)";}}>
                    <span className="h_shim" aria-hidden="true" style={{ position:"absolute",top:0,left:0,width:"35%",height:"100%",background:"rgba(255,255,255,0.2)",transform:"translateX(-110%) skewX(-12deg)",pointerEvents:"none" }} />
                    <span style={{ position:"relative" }}>Get a Free Quote</span>
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true" style={{ position:"relative" }}><path d="M2 6.5h9M6.5 2L11 6.5 6.5 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </button>
                </Link>
                <Link href="/#services" style={{ textDecoration:"none" }}>
                  <button type="button"
                    style={{ display:"inline-flex",alignItems:"center",gap:8,padding:"14px 28px",background:"transparent",color:"#1a1a1a",border:"1.5px solid #1a1a1a",cursor:"pointer",fontFamily:"var(--font-body)",fontWeight:600,fontSize:12,letterSpacing:"0.12em",textTransform:"uppercase",transition:"border-color 0.2s,color 0.2s" }}
                    onMouseEnter={e=>{e.currentTarget.style.borderColor="#C41E3A";e.currentTarget.style.color="#C41E3A";}}
                    onMouseLeave={e=>{e.currentTarget.style.borderColor="#1a1a1a";e.currentTarget.style.color="#1a1a1a";}}>
                    View Services
                  </button>
                </Link>
                <Link href="/contact-us" style={{ textDecoration:"none",display:"inline-flex",alignItems:"center",gap:6,fontFamily:"var(--font-body)",fontWeight:600,fontSize:12,letterSpacing:"0.06em",color:"var(--text-muted)",transition:"color 0.2s" }}
                  onMouseEnter={e=>(e.currentTarget as HTMLAnchorElement).style.color="#C41E3A"}
                  onMouseLeave={e=>(e.currentTarget as HTMLAnchorElement).style.color="var(--text-muted)"}>
                  Contact Us
                  <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true"><path d="M2 5.5h7M5.5 2L9 5.5 5.5 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </Link>
              </div>

              {/* Trust mini stats */}
              <div style={{ animation:"h_up 0.7s 0.54s both ease-out",display:"flex",alignItems:"center",gap:16,flexWrap:"wrap" }}>
                {[{v:"98%",l:"Satisfaction"},{v:"500+",l:"USA Clients"},{v:"24h",l:"Turnaround"}].map((s,i) => (
                  <div key={i} style={{ padding:"10px 18px",border:"1px solid #eee",background:"#fafafa",textAlign:"center",minWidth:86 }}>
                    <div style={{ fontFamily:"var(--font-heading)",fontWeight:700,fontSize:22,color:"#C41E3A",lineHeight:1 }}>{s.v}</div>
                    <div style={{ fontFamily:"var(--font-body)",fontWeight:600,fontSize:9,letterSpacing:"0.1em",textTransform:"uppercase",color:"var(--text-caption)",marginTop:4 }}>{s.l}</div>
                  </div>
                ))}
                <span style={{ fontFamily:"var(--font-body)",fontSize:12.5,color:"var(--text-secondary)",fontWeight:400 }}>San Leandro, California</span>
              </div>
            </div>

            {/* RIGHT — Embroidery Hoop */}
            <div className="h_visual" style={{ flex:"0 0 500px",width:500,height:500,position:"relative",zIndex:1,animation:"h_up 0.8s 0.2s both ease-out" }}>
              <EmbroideryVisual />
            </div>
          </div>
        </div>

        {/* PILL TICKER */}
        <div style={{ position:"relative",zIndex:2,borderTop:"1px solid #eee",background:"#fafafa",overflow:"hidden",padding:"13px 0" }}>
          <div style={{ display:"flex",overflow:"hidden" }}>
            <div className="h_pill_track">
              {[...PILLS,...PILLS,...PILLS,...PILLS].map((p,i) => (
                <span key={i} style={{ display:"inline-flex",alignItems:"center",gap:10,padding:"0 28px",fontFamily:"var(--font-body)",fontWeight:600,fontSize:11.5,letterSpacing:"0.1em",textTransform:"uppercase",color:"#444",flexShrink:0 }}>
                  <span style={{ width:4,height:4,borderRadius:"50%",background:i%2===0?"#C41E3A":"#D4AF37" }} />
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* STATS BAR */}
        <div ref={stats.ref} style={{ position:"relative",zIndex:2,background:"#fff",borderTop:"1px solid #eee" }}>
          <div className="h_statsgrid" style={{ maxWidth:1320,margin:"0 auto",padding:"0 28px",display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:1,background:"#eee" }}>
            {STATS.map((s,i) => (
              <div key={s.label} style={{ background:"#fff",padding:"32px 20px",textAlign:"center",opacity:stats.visible?1:0,transform:stats.visible?"translateY(0)":"translateY(20px)",transition:`opacity 0.6s ${i*.1}s ease,transform 0.6s ${i*.1}s ease` }}>
                <div style={{ fontFamily:"var(--font-heading)",fontWeight:700,fontSize:"clamp(36px,3.8vw,52px)",color:s.color,lineHeight:1,letterSpacing:"-0.025em" }}>
                  <Counter value={s.value} suffix={s.suffix} trigger={stats.visible} />
                </div>
                <div style={{ fontFamily:"var(--font-body)",fontWeight:600,fontSize:10.5,letterSpacing:"0.14em",textTransform:"uppercase",color:"var(--text-caption)",marginTop:8 }}>{s.label}</div>
                <div style={{ margin:"10px auto 0",height:1.5,background:s.color,width:stats.visible?"36px":"0",transition:`width 0.8s ${i*.1+.3}s ease` }} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}