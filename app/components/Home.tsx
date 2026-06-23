"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useCallback } from "react";
import { PRICING_FROM } from "@/lib/pricing";
import { SITE_STATS } from "@/lib/site-data";

// ── Data ──────────────────────────────────────────────────────────────
const STATS = [
  { value: SITE_STATS.designsDelivered, suffix: "+", label: "Designs Delivered", color: "#C41E3A" },
  { value: SITE_STATS.satisfaction,   suffix: "%", label: "Satisfaction Rate",  color: "#D4AF37" },
  { value: SITE_STATS.turnaroundHours, suffix: "H", label: "Turnaround",         color: "#C41E3A" },
  { value: SITE_STATS.happyClients,  suffix: "+", label: "Happy Clients",      color: "#D4AF37" },
] as const;

const PILLS = [
  "Embroidery Digitizing","Vector Art Conversion","Custom Patches",
  "24h Delivery","All Machine Formats",PRICING_FROM.embroideryTag,"Free Revisions","USA-Based Studio",
] as const;

const ORBIT_ITEMS = [
  { label:"DST", color:"#C41E3A", r:175, dur:14, startAngle:0   },
  { label:"PES", color:"#D4AF37", r:175, dur:14, startAngle:90  },
  { label:"SVG", color:"#C41E3A", r:175, dur:14, startAngle:180 },
  { label:"AI",  color:"#D4AF37", r:175, dur:14, startAngle:270 },
  { label:"EMB", color:"#C41E3A", r:130, dur:10, startAngle:45  },
  { label:"EPS", color:"#D4AF37", r:130, dur:10, startAngle:225 },
] as const;

// ── Typewriter ────────────────────────────────────────────────────────
function Typewriter({ phrases }: { phrases: string[] }) {
  const [idx, setIdx]   = useState(0);
  const [text, setText] = useState("");
  const [del, setDel]   = useState(false);
  useEffect(() => {
    const full = phrases[idx];
    let t: ReturnType<typeof setTimeout>;
    if (!del && text.length < full.length)        t = setTimeout(() => setText(full.slice(0, text.length + 1)), 55);
    else if (!del && text.length === full.length) t = setTimeout(() => setDel(true), 2600);
    else if (del && text.length > 0)              t = setTimeout(() => setText(text.slice(0, -1)), 30);
    else { setDel(false); setIdx(i => (i + 1) % phrases.length); }
    return () => clearTimeout(t);
  }, [text, del, idx, phrases]);
  return (
    <span style={{ color:"#C41E3A" }}>
      {text}
      <span aria-hidden="true" style={{ borderRight:"3px solid #C41E3A", marginLeft:3, animation:"h_blink 0.9s step-end infinite" }} />
    </span>
  );
}

// ── Counter ───────────────────────────────────────────────────────────
function Counter({ value, suffix, trigger }: { value:number; suffix:string; trigger:boolean }) {
  const [n, setN] = useState(0);
  const done = useRef(false);
  useEffect(() => {
    if (!trigger || done.current) return;
    done.current = true;
    let cur = 0; const inc = value / 60;
    const id = setInterval(() => { cur += inc; if (cur >= value) { setN(value); clearInterval(id); } else setN(Math.floor(cur)); }, 20);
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

// ── Thread Canvas ─────────────────────────────────────────────────────
function ThreadCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const ani = useRef<number>(0);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const cx = cv.getContext("2d"); if (!cx) return;
    const dpr = window.devicePixelRatio || 1;
    const rsz = () => { cv.width = cv.offsetWidth*dpr; cv.height = cv.offsetHeight*dpr; cx.setTransform(dpr,0,0,dpr,0,0); };
    rsz(); const ro = new ResizeObserver(rsz); ro.observe(cv);
    const W=()=>cv.offsetWidth, H=()=>cv.offsetHeight;
    const reduced = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    type T={pts:{x:number;y:number}[];col:string;w:number;d:number;s:number;o:number};
    const mk=():T[]=>Array.from({length:14},(_,i)=>{
      const pts:{x:number;y:number}[]=[]; let x=Math.random()*W(),y=Math.random()*H()*.9;
      for(let j=0;j<7;j++){x+=(Math.random()-.3)*W()*.18;y+=(Math.random()-.2)*H()*.12;pts.push({x,y});}
      return {pts,col:["rgba(196,30,58,","rgba(212,175,55,"][i%2],w:Math.random()*.9+.4,d:5+Math.random()*9,s:.3+Math.random()*.7,o:Math.random()*20};
    });
    let threads=mk(),t=0;
    const draw=()=>{
      const w=W(),h=H(); cx.clearRect(0,0,w,h);
      for(let x=0;x<w;x+=32)for(let y=0;y<h;y+=32){cx.beginPath();cx.arc(x+Math.sin(t+y*.02)*2,y+Math.cos(t+x*.02)*2,.7,0,Math.PI*2);cx.fillStyle=`rgba(196,30,58,${.028+Math.sin(t+x*.01)*.012})`;cx.fill();}
      if(!reduced){threads.forEach((th,i)=>{if(th.pts.length<2)return;cx.beginPath();cx.moveTo(th.pts[0].x,th.pts[0].y);for(let j=1;j<th.pts.length;j++){const p=th.pts[j-1],c=th.pts[j];cx.quadraticCurveTo((p.x+c.x)/2+(c.y-p.y)*.15,(p.y+c.y)/2-(c.x-p.x)*.15,c.x,c.y);}cx.strokeStyle=`${th.col}${.09+Math.sin(t+i*.7)*.04})`;cx.lineWidth=th.w;cx.setLineDash([th.d,th.d*1.4]);cx.lineDashOffset=-(th.o+t*th.s*42);cx.lineCap="round";cx.stroke();cx.setLineDash([]);});t+=.011;ani.current=requestAnimationFrame(draw);}
    };
    draw();
    const onR=()=>{threads=mk();}; window.addEventListener("resize",onR);
    return ()=>{cancelAnimationFrame(ani.current);ro.disconnect();window.removeEventListener("resize",onR);};
  },[]);
  return <canvas ref={ref} aria-hidden="true" style={{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none"}}/>;
}

// ── 3D Visual — Premium Needle & Orbit System ─────────────────────────
function Visual3D() {
  const [angle, setAngle] = useState(0);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const wrapRef = useRef<HTMLDivElement>(null);
  const rafRef  = useRef<number>(0);
  const angRef  = useRef(0);

  // continuous rotation
  useEffect(() => {
    const tick = () => { angRef.current += 0.25; setAngle(angRef.current); rafRef.current = requestAnimationFrame(tick); };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  // mouse parallax
  const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const r = wrapRef.current?.getBoundingClientRect();
    if (!r) return;
    const px = (e.clientX - r.left) / r.width  - 0.5;
    const py = (e.clientY - r.top)  / r.height - 0.5;
    setMouseOffset({ x: px * 18, y: py * 14 });
  }, []);
  const onMouseLeave = useCallback(() => setMouseOffset({ x:0, y:0 }), []);

  // compute orbit position
  const orbitPos = (r: number, deg: number) => ({
    x: Math.cos((deg * Math.PI) / 180) * r,
    y: Math.sin((deg * Math.PI) / 180) * r,
  });

  return (
    <div
      ref={wrapRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      aria-hidden="true"
      style={{ width:"100%", height:"100%", position:"relative", display:"flex", alignItems:"center", justifyContent:"center" }}
    >
      {/* Parallax container */}
      <div style={{
        position:"relative", width:380, height:380,
        transform:`rotateX(${-mouseOffset.y}deg) rotateY(${mouseOffset.x}deg)`,
        transition:"transform 0.12s ease-out",
        transformStyle:"preserve-3d",
      }} className="h_visual-orbit">

        {/* ── Dashed orbit circles ── */}
        {[195, 155, 112].map((r, i) => (
          <div key={i} style={{
            position:"absolute", top:"50%", left:"50%",
            width:r*2, height:r*2, marginTop:-r, marginLeft:-r,
            borderRadius:"50%",
            border:`1px dashed ${i===1?"rgba(212,175,55,0.18)":"rgba(196,30,58,0.14)"}`,
            animation:`h_spinring ${20+i*8}s linear infinite ${i%2?"reverse":""}`,
          }} />
        ))}

        {/* ── Solid glow rings ── */}
        {[188, 148].map((r, i) => (
          <div key={i} style={{
            position:"absolute", top:"50%", left:"50%",
            width:r*2, height:r*2, marginTop:-r, marginLeft:-r,
            borderRadius:"50%",
            border:`1px solid ${i===0?"rgba(196,30,58,0.08)":"rgba(212,175,55,0.07)"}`,
            boxShadow:`0 0 24px 2px ${i===0?"rgba(196,30,58,0.04)":"rgba(212,175,55,0.04)"}`,
          }} />
        ))}

        {/* ── Orbiting format labels ── */}
        {ORBIT_ITEMS.map((item) => {
          const currentAngle = (item.startAngle + angle * (175 / item.r)) % 360;
          const pos = orbitPos(item.r, currentAngle);
          const scale = 0.85 + 0.15 * ((Math.sin((currentAngle * Math.PI) / 180) + 1) / 2);
          const opacity = 0.5 + 0.5 * ((Math.sin((currentAngle * Math.PI) / 180) + 1) / 2);
          return (
            <div
              key={item.label}
              style={{
                position:"absolute",
                top:"50%", left:"50%",
                transform:`translate(calc(${pos.x}px - 50%), calc(${pos.y}px - 50%)) scale(${scale})`,
                opacity,
                zIndex: Math.round(scale * 3),
                transition:"none",
              }}
            >
              <div style={{
                padding:"7px 14px",
                background:"#fff",
                border:`1.5px solid ${item.color}30`,
                boxShadow:`0 4px 20px rgba(0,0,0,0.08), 0 0 0 1px ${item.color}15`,
                fontFamily:"'DM Sans',sans-serif",
                fontWeight:700, fontSize:11,
                letterSpacing:"0.1em",
                color:"#222",
                whiteSpace:"nowrap",
                backdropFilter:"blur(4px)",
              }}>
                <span style={{ color:item.color, marginRight:5, fontSize:9 }}>●</span>
                {item.label}
              </div>
            </div>
          );
        })}

        {/* ── Center core ── */}
        <div style={{
          position:"absolute", top:"50%", left:"50%",
          width:130, height:130,
          marginTop:-65, marginLeft:-65,
          zIndex:10,
        }}>
          {/* Outer glow pulse */}
          <div style={{ position:"absolute", inset:-24, borderRadius:"50%", background:"radial-gradient(circle,rgba(196,30,58,0.2) 0%,transparent 70%)", animation:"h_glowbig 3s ease-in-out infinite" }} />
          {/* Mid ring */}
          <div style={{ position:"absolute", inset:-8, borderRadius:"50%", border:"1px solid rgba(196,30,58,0.25)", animation:"h_spinring 8s linear infinite" }} />
          <div style={{ position:"absolute", inset:-4, borderRadius:"50%", border:"1px solid rgba(212,175,55,0.2)", animation:"h_spinring 12s linear infinite reverse" }} />

          {/* Core sphere */}
          <div style={{
            width:"100%", height:"100%",
            borderRadius:"50%",
            background:"linear-gradient(145deg, #C41E3A 0%, #7a0f1e 55%, #3d0710 100%)",
            boxShadow:"0 16px 48px rgba(196,30,58,0.5), 0 4px 16px rgba(0,0,0,0.3), inset 0 2px 0 rgba(255,255,255,0.18), inset 0 -4px 12px rgba(0,0,0,0.3)",
            display:"flex", alignItems:"center", justifyContent:"center",
            animation:"h_corepulse 4s ease-in-out infinite",
            position:"relative",
          }}>
            {/* Shine highlight */}
            <div style={{ position:"absolute", top:10, left:18, width:32, height:18, borderRadius:"50%", background:"rgba(255,255,255,0.15)", transform:"rotate(-30deg)", filter:"blur(4px)" }} />

            {/* Needle SVG */}
            <svg width="44" height="44" viewBox="0 0 44 44" fill="none" style={{ filter:"drop-shadow(0 3px 6px rgba(0,0,0,0.4))", position:"relative", zIndex:1 }}>
              {/* Needle body */}
              <path d="M22 6 L25 34 L22 40 L19 34 Z" fill="rgba(255,255,255,0.92)" />
              {/* Needle head/eye */}
              <ellipse cx="22" cy="10" rx="3" ry="4.5" fill="rgba(255,255,255,0.35)" />
              <ellipse cx="22" cy="9.5" rx="1.5" ry="2" fill="rgba(0,0,0,0.7)" />
              {/* Gold thread */}
              <path d="M25 13 Q35 10 37 18 Q35 26 27 25 Q22 28 23 35" stroke="rgba(212,175,55,0.9)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
              {/* Thread shimmer */}
              <path d="M25 13 Q35 10 37 18 Q35 26 27 25" stroke="rgba(255,255,255,0.3)" strokeWidth=".6" fill="none" strokeLinecap="round" strokeDasharray="2 4" />
            </svg>
          </div>
        </div>

        {/* ── Corner decorative marks ── */}
        {[
          { top:0,   left:0,   rot:0   },
          { top:0,   right:0,  rot:90  },
          { bottom:0,right:0,  rot:180 },
          { bottom:0,left:0,   rot:270 },
        ].map((pos,i)=>(
          <div key={i} aria-hidden="true" style={{ position:"absolute", ...pos, width:20, height:20 }}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ transform:`rotate(${pos.rot}deg)` }}>
              <path d="M2 18 L2 2 L18 2" stroke={i%2===0?"rgba(196,30,58,0.35)":"rgba(212,175,55,0.3)"} strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
        ))}

        {/* ── Floating micro stat badges ── */}
        {[
          { label: SITE_STATS.turnaroundLabel, sub: "Turnaround", top: "8%", left: "-12%", delay: "0s" },
          { label: PRICING_FROM.embroidery, sub: "per 1K stitches", top: "8%", right: "-12%", delay: "0.5s" },
          { label: SITE_STATS.satisfactionLabel, sub: "Satisfaction", bottom: "8%", left: "-12%", delay: "1s" },
          { label: "Free", sub: "Revisions", bottom: "8%", right: "-12%", delay: "1.5s" },
        ].map(b=>(
          <div key={b.label} className="h_float_badge" style={{
            position:"absolute", ...{top:b.top,bottom:(b as any).bottom,left:(b as any).left,right:(b as any).right},
            background:"#fff",
            border:"1px solid #eee",
            boxShadow:"0 8px 28px rgba(0,0,0,0.09)",
            padding:"10px 14px",
            animation:`h_floatbadge 4s ${b.delay} ease-in-out infinite`,
            zIndex:20,
            minWidth:84,
          }}>
            <div style={{ fontFamily:"'Cormorant Garant',serif", fontWeight:700, fontSize:22, color:"#C41E3A", lineHeight:1, letterSpacing:"-0.02em" }}>{b.label}</div>
            <div style={{ fontFamily:"'DM Sans',sans-serif", fontWeight:600, fontSize:9, letterSpacing:"0.1em", textTransform:"uppercase", color:"#aaa", marginTop:3 }}>{b.sub}</div>
          </div>
        ))}

      </div>
    </div>
  );
}

// ── Main Hero ─────────────────────────────────────────────────────────
export default function HeroSection() {
  const stats = useInView(0.15);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garant:ital,wght@0,600;0,700;1,600;1,700&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        *,*::before,*::after{box-sizing:border-box;}

        @keyframes h_blink       { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes h_up          { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes h_glow        { 0%,100%{opacity:.55} 50%{opacity:1} }
        @keyframes h_spinring    { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes h_corepulse   { 0%,100%{transform:scale(1);box-shadow:0 16px 48px rgba(196,30,58,0.5),0 4px 16px rgba(0,0,0,0.3),inset 0 2px 0 rgba(255,255,255,0.18),inset 0 -4px 12px rgba(0,0,0,0.3)} 50%{transform:scale(1.04);box-shadow:0 24px 64px rgba(196,30,58,0.65),0 8px 24px rgba(0,0,0,0.35),inset 0 2px 0 rgba(255,255,255,0.22),inset 0 -4px 12px rgba(0,0,0,0.3)} }
        @keyframes h_glowbig     { 0%,100%{opacity:.5;transform:scale(1)} 50%{opacity:1;transform:scale(1.18)} }
        @keyframes h_floatbadge  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes h_pillscroll  { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        @keyframes h_shim        { from{transform:translateX(-110%) skewX(-12deg)} to{transform:translateX(260%) skewX(-12deg)} }
        @keyframes h_scanline    { 0%{transform:translateY(-100%);opacity:0} 10%{opacity:1} 90%{opacity:1} 100%{transform:translateY(200%);opacity:0} }
        @keyframes h_topbar      { 0%,100%{background-position:0% 50%} 50%{background-position:100% 50%} }
        @keyframes h_stardot     { 0%,100%{opacity:.3;transform:scale(1)} 50%{opacity:1;transform:scale(1.6)} }

        .h_shimbtn:hover .h_shim { animation:h_shim 0.7s ease forwards; }
        .h_pill_track { display:flex; gap:0; animation:h_pillscroll 28s linear infinite; white-space:nowrap; }
        .h_pill_track:hover { animation-play-state:paused; }

        @media(max-width:1024px){ .h_grid{flex-direction:column!important;} .h_visual{width:100%!important;height:420px!important;flex:none!important;max-width:520px!important;margin:0 auto!important;} }
        @media(max-width:768px){
          .h_hero-wrap{padding:108px 20px 56px!important;}
          .h_grid{gap:40px!important;}
          .h_visual{height:340px!important;max-width:100%!important;}
          .h_visual-orbit{width:min(100%,300px)!important;height:min(100%,300px)!important;}
          .h_float_badge{display:none!important;}
          .h_trust{flex-direction:column!important;align-items:flex-start!important;gap:14px!important;}
        }
        @media(max-width:640px){ .h_statsgrid{grid-template-columns:1fr 1fr!important;} .h_ctas{flex-direction:column!important;align-items:stretch!important;} }
        @media(max-width:480px){
          .h_hero-wrap{padding:96px 16px 48px!important;}
          .h_statsgrid{grid-template-columns:1fr!important;}
          .h_visual{height:280px!important;}
          .h_stat-cell{padding:24px 16px!important;}
        }
        @media(prefers-reduced-motion:reduce){ .h_pill_track,.h_spinring{animation:none!important;} }
      `}</style>

      <section aria-label="Hero" id="main-content" style={{position:"relative",background:"#fff",overflow:"hidden"}}>

        {/* Animated gradient top bar */}
        <div style={{height:3,background:"linear-gradient(90deg,#C41E3A,#D4AF37,#C41E3A)",backgroundSize:"200% 200%",animation:"h_topbar 4s ease infinite"}} />

        {/* BG layer */}
        <div aria-hidden="true" style={{position:"absolute",inset:0,pointerEvents:"none"}}>
          <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(circle,rgba(196,30,58,0.05) 1px,transparent 1px)",backgroundSize:"28px 28px"}} />
          <div style={{position:"absolute",top:"-12%",left:"-8%",width:"55%",height:"85%",background:"radial-gradient(ellipse at 30% 30%,rgba(196,30,58,0.08) 0%,transparent 62%)",animation:"h_glow 7s ease-in-out infinite"}} />
          <div style={{position:"absolute",top:"-5%",right:"-10%",width:"50%",height:"70%",background:"radial-gradient(ellipse at 70% 25%,rgba(212,175,55,0.07) 0%,transparent 60%)",animation:"h_glow 9s 2s ease-in-out infinite"}} />
          {/* scan line */}
          <div style={{position:"absolute",left:0,right:0,height:1,background:"linear-gradient(90deg,transparent,rgba(196,30,58,0.22),rgba(212,175,55,0.15),transparent)",animation:"h_scanline 9s 1s ease-in-out infinite",pointerEvents:"none"}} />
          {/* corner stardots */}
          {[[2,2],[98,2],[2,98],[98,98]].map(([x,y],i)=>(
            <div key={i} style={{position:"absolute",left:`${x}%`,top:`${y}%`,width:6,height:6,borderRadius:"50%",background:i%2===0?"#C41E3A":"#D4AF37",animation:`h_stardot ${2+i*.5}s ${i*.4}s ease-in-out infinite`}} />
          ))}
        </div>

        <ThreadCanvas />

        {/* ── CONTENT ── */}
        <div className="h_hero-wrap" style={{maxWidth:1320,margin:"0 auto",padding:"128px 28px 80px",position:"relative",zIndex:2}}>
          <div className="h_grid" style={{display:"flex",alignItems:"center",gap:72}}>

            {/* LEFT */}
            <div style={{flex:1,minWidth:0}}>

              {/* Eyebrow */}
              <div style={{animation:"h_up 0.55s 0.05s both ease-out",marginBottom:24}}>
                <span style={{display:"inline-flex",alignItems:"center",gap:8,padding:"6px 18px",border:"1px solid rgba(196,30,58,0.22)",background:"rgba(196,30,58,0.04)",fontFamily:"'DM Sans',sans-serif",fontWeight:600,fontSize:11,letterSpacing:"0.2em",textTransform:"uppercase",color:"#C41E3A"}}>
                  <span style={{width:5,height:5,borderRadius:"50%",background:"#C41E3A",display:"inline-block",animation:"h_stardot 2s ease-in-out infinite"}} />
                  Premium Digitizing Studio · USA
                </span>
              </div>

              {/* Headline */}
              <h1 style={{animation:"h_up 0.7s 0.12s both ease-out",margin:"0 0 8px"}}>
                <span style={{display:"block",fontFamily:"'Cormorant Garant',serif",fontWeight:700,fontSize:"clamp(48px,5.8vw,88px)",lineHeight:0.98,color:"#111",letterSpacing:"-0.03em"}}>
                  Your Art.
                </span>
                <span style={{display:"block",fontFamily:"'Cormorant Garant',serif",fontWeight:700,fontSize:"clamp(48px,5.8vw,88px)",lineHeight:0.98,letterSpacing:"-0.03em",minHeight:"1.08em",marginTop:4}}>
                  <Typewriter phrases={["Machine-Ready.","Stitch-Perfect.","Vector-Sharp.","Delivered in 24h."]} />
                </span>
              </h1>

              {/* Gold rule */}
              <div style={{animation:"h_up 0.6s 0.28s both ease-out",width:56,height:2,background:"linear-gradient(90deg,#C41E3A,#D4AF37)",margin:"24px 0"}} />

              {/* Sub-copy */}
              <p style={{animation:"h_up 0.7s 0.36s both ease-out",fontFamily:"'DM Sans',sans-serif",fontWeight:300,fontSize:17.5,lineHeight:1.85,color:"#555",maxWidth:500,letterSpacing:"0.01em",marginBottom:36}}>
                Embroidery digitizing, vector art & custom patches for brands, teams & apparel businesses.
                Starting at <strong style={{fontWeight:700,color:"#111"}}>{PRICING_FROM.embroidery}</strong> {PRICING_FROM.embroideryUnit} · vector art from <strong style={{fontWeight:700,color:"#111"}}>{PRICING_FROM.vector}</strong> — free revisions, all machine formats.
              </p>

              {/* CTAs */}
              <div className="h_ctas" style={{animation:"h_up 0.7s 0.44s both ease-out",display:"flex",gap:14,flexWrap:"wrap",alignItems:"center",marginBottom:44}}>
                <Link href="/#quote" style={{textDecoration:"none"}}>
                  <button type="button" className="h_shimbtn"
                    style={{position:"relative",overflow:"hidden",display:"inline-flex",alignItems:"center",gap:9,padding:"15px 34px",background:"#C41E3A",color:"#fff",border:"none",cursor:"pointer",fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:12,letterSpacing:"0.15em",textTransform:"uppercase",boxShadow:"0 8px 32px rgba(196,30,58,0.32)",transition:"background 0.22s,transform 0.2s,box-shadow 0.22s"}}
                    onMouseEnter={e=>{e.currentTarget.style.background="#a01830";e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 16px 40px rgba(196,30,58,0.44)";}}
                    onMouseLeave={e=>{e.currentTarget.style.background="#C41E3A";e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="0 8px 32px rgba(196,30,58,0.32)";}}>
                    <span className="h_shim" aria-hidden="true" style={{position:"absolute",top:0,left:0,width:"35%",height:"100%",background:"rgba(255,255,255,0.2)",transform:"translateX(-110%) skewX(-12deg)",pointerEvents:"none"}} />
                    <span style={{position:"relative"}}>Get a Free Quote</span>
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true" style={{position:"relative"}}><path d="M2 6.5h9M6.5 2L11 6.5 6.5 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </button>
                </Link>

                <Link href="/#services" style={{textDecoration:"none"}}>
                  <button type="button"
                    style={{display:"inline-flex",alignItems:"center",gap:8,padding:"14px 28px",background:"transparent",color:"#1a1a1a",border:"1.5px solid #1a1a1a",cursor:"pointer",fontFamily:"'DM Sans',sans-serif",fontWeight:600,fontSize:12,letterSpacing:"0.12em",textTransform:"uppercase",transition:"border-color 0.2s,color 0.2s"}}
                    onMouseEnter={e=>{e.currentTarget.style.borderColor="#C41E3A";e.currentTarget.style.color="#C41E3A";}}
                    onMouseLeave={e=>{e.currentTarget.style.borderColor="#1a1a1a";e.currentTarget.style.color="#1a1a1a";}}>
                    View Services
                  </button>
                </Link>

                <Link href="/contact-us" style={{textDecoration:"none",display:"inline-flex",alignItems:"center",gap:6,fontFamily:"'DM Sans',sans-serif",fontWeight:600,fontSize:12,letterSpacing:"0.06em",color:"#888",transition:"color 0.2s"}}
                  onMouseEnter={e=>(e.currentTarget as HTMLAnchorElement).style.color="#C41E3A"}
                  onMouseLeave={e=>(e.currentTarget as HTMLAnchorElement).style.color="#888"}>
                  Contact Us
                  <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true"><path d="M2 5.5h7M5.5 2L9 5.5 5.5 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </Link>
              </div>

              {/* Trust row */}
              <div className="h_trust" style={{animation:"h_up 0.7s 0.54s both ease-out",display:"flex",alignItems:"center",gap:16,flexWrap:"wrap"}}>
                {[
                  { value: SITE_STATS.satisfactionLabel, label: "Satisfaction" },
                  { value: SITE_STATS.clientsLabel, label: "USA Clients" },
                  { value: SITE_STATS.turnaroundLabel, label: "Turnaround" },
                ].map((item) => (
                  <div key={item.label} style={{padding:"10px 16px",border:"1px solid #eee",background:"#fafafa",textAlign:"center",minWidth:88}}>
                    <div style={{fontFamily:"'Cormorant Garant',serif",fontWeight:700,fontSize:20,color:"#C41E3A",lineHeight:1}}>{item.value}</div>
                    <div style={{fontFamily:"'DM Sans',sans-serif",fontWeight:600,fontSize:9,letterSpacing:"0.1em",textTransform:"uppercase",color:"#999",marginTop:4}}>{item.label}</div>
                  </div>
                ))}
                <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:12.5,color:"#777",fontWeight:400}}>
                  USA-based studio · Fremont, California
                </span>
              </div>
            </div>

            {/* RIGHT — 3D Visual */}
            <div className="h_visual" style={{flex:"0 0 500px",width:500,height:500,position:"relative",zIndex:1,animation:"h_up 0.8s 0.2s both ease-out"}}>
              <Visual3D />
            </div>
          </div>
        </div>

        {/* ── PILL TICKER ── */}
        <div style={{position:"relative",zIndex:2,borderTop:"1px solid #eee",background:"#fafafa",overflow:"hidden",padding:"13px 0"}}>
          <div style={{display:"flex",overflow:"hidden"}}>
            <div className="h_pill_track">
              {[...PILLS,...PILLS,...PILLS,...PILLS].map((p,i)=>(
                <span key={i} style={{display:"inline-flex",alignItems:"center",gap:10,padding:"0 28px",fontFamily:"'DM Sans',sans-serif",fontWeight:600,fontSize:11.5,letterSpacing:"0.1em",textTransform:"uppercase",color:"#444",flexShrink:0}}>
                  <span style={{width:4,height:4,borderRadius:"50%",background:i%2===0?"#C41E3A":"#D4AF37",display:"inline-block"}} />
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ── STATS BAR ── */}
        <div ref={stats.ref} style={{position:"relative",zIndex:2,background:"#fff",borderTop:"1px solid #eee"}}>
          <div className="h_statsgrid" style={{maxWidth:1320,margin:"0 auto",padding:"0 28px",display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:1,background:"#eee"}}>
            {STATS.map((s,i)=>(
              <div key={s.label} className="h_stat-cell" style={{background:"#fff",padding:"32px 20px",textAlign:"center",opacity:stats.visible?1:0,transform:stats.visible?"translateY(0)":"translateY(20px)",transition:`opacity 0.6s ${i*.1}s ease,transform 0.6s ${i*.1}s ease`}}>
                <div style={{fontFamily:"'Cormorant Garant',serif",fontWeight:700,fontSize:"clamp(36px,3.8vw,52px)",color:s.color,lineHeight:1,letterSpacing:"-0.025em"}}>
                  <Counter value={s.value} suffix={s.suffix} trigger={stats.visible} />
                </div>
                <div style={{fontFamily:"'DM Sans',sans-serif",fontWeight:600,fontSize:10.5,letterSpacing:"0.14em",textTransform:"uppercase",color:"#999",marginTop:8}}>{s.label}</div>
                <div style={{margin:"10px auto 0",height:1.5,background:s.color,width:stats.visible?"36px":"0",transition:`width 0.8s ${i*.1+.3}s ease`}} />
              </div>
            ))}
          </div>
        </div>

      </section>
    </>
  );
}   