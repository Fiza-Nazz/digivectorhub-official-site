"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { isValidEmail, submitContactForm } from "@/lib/submit-contact";
import { PRICING_FROM } from "@/lib/pricing";
import { SITE_STATS } from "@/lib/site-data";

const FEATURES = [
  { title: "Premium Quality", description: "Expert digitization with stitch-perfect, machine-ready craftsmanship", icon: "quality", stat: SITE_STATS.satisfactionLabel },
  { title: "Fast Turnaround", description: `Most projects delivered within ${SITE_STATS.turnaroundHours} hours`, icon: "speed", stat: SITE_STATS.turnaroundLabel.toUpperCase() },
  { title: "Free Revisions", description: "Revisions included until your design is approved", icon: "revisions", stat: "Free" },
  { title: "Easy Upload", description: "Drag-and-drop your artwork — JPG, PNG, PDF, AI, EPS & more", icon: "upload", stat: "10MB" },
  { title: "24/7 Support", description: "Reach us anytime at support@digivectorhub.us or (510) 836-6100", icon: "support", stat: "24/7" },
] as const;

const QUOTE_STATS = [
  [SITE_STATS.designsLabel, "Designs Delivered"],
  [SITE_STATS.satisfactionLabel, "Satisfaction"],
  [SITE_STATS.clientsLabel, "Happy Clients"],
] as const;

const SERVICE_OPTIONS = ["Embroidery Digitizing", "Vector Art Conversion", "Custom Patches"] as const;
const ACCEPTED_FILE_TYPES = ".jpg,.jpeg,.png,.pdf,.gif,.ai,.eps,.dst,.pes,.svg";
const MAX_FILE_SIZE_MB = 10;

function FeatureIcon({ name }: { name: string }) {
  const s = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none" as const, stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  switch (name) {
    case "quality": return <svg {...s}><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 18l-6.2 3.1L7 14.2 2 9.3l6.9-1L12 2z" /></svg>;
    case "speed": return <svg {...s}><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2.5" /><path d="M9.5 2.5h5" /></svg>;
    case "revisions": return <svg {...s}><path d="M4 12a8 8 0 0 1 13.7-5.66L20 8.5" /><path d="M20 4v4.5h-4.5" /><path d="M20 12a8 8 0 0 1-13.7 5.66L4 15.5" /><path d="M4 20v-4.5h4.5" /></svg>;
    case "upload": return <svg {...s}><path d="M12 15V4" /><path d="M8 8l4-4 4 4" /><path d="M4 16v3a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-3" /></svg>;
    case "support": return <svg {...s}><path d="M4 13V12a8 8 0 0 1 16 0v1" /><rect x="3" y="13" width="4" height="6" rx="1.2" /><rect x="17" y="13" width="4" height="6" rx="1.2" /><path d="M20 19.5a4 4 0 0 1-4 3.5h-2" /></svg>;
    default: return null;
  }
}

type FormState = { fullName: string; email: string; phone: string; serviceType: string; details: string };
const INITIAL_FORM: FormState = { fullName: "", email: "", phone: "", serviceType: "", details: "" };
function formatBytes(b: number) { if (b < 1024) return `${b}B`; if (b < 1048576) return `${(b / 1024).toFixed(0)}KB`; return `${(b / 1048576).toFixed(1)}MB`; }

function useInView<T extends HTMLElement>(threshold = 0.12) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

export default function QuoteSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [files, setFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const { ref: introRef, inView: introIn } = useInView<HTMLDivElement>(0.1);
  const { ref: leftRef, inView: leftIn } = useInView<HTMLDivElement>(0.1);
  const { ref: rightRef, inView: rightIn } = useInView<HTMLDivElement>(0.1);

  // Parallax mouse tracking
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

  // Subtle canvas background (light theme: faint dotted grid + soft connecting lines)
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const resize = () => { canvas.width = canvas.offsetWidth * devicePixelRatio; canvas.height = canvas.offsetHeight * devicePixelRatio; ctx.scale(devicePixelRatio, devicePixelRatio); };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const W = () => canvas.offsetWidth, H = () => canvas.offsetHeight;

    // Particles
    const PARTICLES = 50;
    const particles = Array.from({ length: PARTICLES }, () => ({
      x: Math.random() * 1400, y: Math.random() * 900,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.6 + 0.4,
      opacity: Math.random() * 0.35 + 0.08,
      color: Math.random() > 0.6 ? "196,30,58" : Math.random() > 0.5 ? "212,175,55" : "20,20,20",
    }));

    const GRID_COLS = 10, GRID_ROWS = 7;

    let t = 0;
    const draw = () => {
      const w = W(), h = H();
      ctx.clearRect(0, 0, w, h);

      // Perspective grid (very faint on white)
      const vanishX = w * 0.5, vanishY = h * 0.3;
      ctx.save();
      for (let i = 0; i <= GRID_COLS; i++) {
        const x = (i / GRID_COLS) * w;
        const waveMid = Math.sin(t * 0.6 + i * 0.4) * 12;
        ctx.beginPath();
        ctx.moveTo(vanishX + (x - vanishX) * 0.02, vanishY + waveMid);
        ctx.lineTo(x, h);
        ctx.strokeStyle = `rgba(196,30,58,${0.025 + Math.sin(t + i) * 0.008})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
      for (let j = 0; j <= GRID_ROWS; j++) {
        const progress = j / GRID_ROWS;
        const y = vanishY + (h - vanishY) * progress;
        const xLeft = vanishX - (vanishX) * progress;
        const xRight = vanishX + (w - vanishX) * progress;
        ctx.beginPath();
        ctx.moveTo(xLeft, y);
        ctx.lineTo(xRight, y);
        ctx.strokeStyle = `rgba(212,175,55,${0.035 * progress})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
      ctx.restore();

      // Particles
      if (!prefersReduced) {
        particles.forEach((p) => {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
          if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.color},${p.opacity})`;
          ctx.fill();
        });

        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 80) {
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.strokeStyle = `rgba(196,30,58,${(1 - dist / 80) * 0.06})`;
              ctx.lineWidth = 0.4;
              ctx.stroke();
            }
          }
        }
      }

      t += 0.008;
      if (!prefersReduced) animRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animRef.current); ro.disconnect(); };
  }, []);

  const handleFieldChange = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm(p => ({ ...p, [field]: e.target.value }));

  const addFiles = useCallback((incoming: FileList | null) => {
    if (!incoming?.length) return;
    const accepted: File[] = []; let rejected = false;
    Array.from(incoming).forEach(f => {
      if (/\.(jpe?g|png|pdf|gif|ai|eps|dst|pes|svg)$/i.test(f.name) && f.size <= MAX_FILE_SIZE_MB * 1048576) accepted.push(f);
      else rejected = true;
    });
    setFileError(rejected ? `Unsupported files skipped. Use JPG, PNG, PDF, GIF, AI, EPS, DST, PES, or SVG up to ${MAX_FILE_SIZE_MB}MB.` : null);
    if (accepted.length) setFiles(p => [...p, ...accepted]);
  }, []);

  const handleDrop = (e: React.DragEvent) => { e.preventDefault(); setIsDragging(false); addFiles(e.dataTransfer.files); };
  const removeFile = (i: number) => setFiles(p => p.filter((_, j) => j !== i));
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!files.length) {
      setFileError("Please upload at least one design file.");
      return;
    }
    if (!form.fullName.trim() || !form.email.trim() || !form.serviceType) {
      setSubmitError("Please enter your name, email, and service type.");
      return;
    }
    if (!isValidEmail(form.email)) {
      setSubmitError("Enter a valid email address.");
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    try {
      const fileNames = files.map((f) => f.name).join(", ");
      const message = [
        form.details.trim(),
        files.length > 1 ? `Uploaded files: ${fileNames}` : "",
      ].filter(Boolean).join("\n\n") || `Quote request for ${form.serviceType}.`;

      await submitContactForm({
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        subject: form.serviceType,
        message,
        contactPref: "email",
        fileName: fileNames,
        file: files[0],
        formSource: "Home Quote Form",
      });

      setSubmitted(true);
      setForm(INITIAL_FORM);
      setFiles([]);
      setFileError(null);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Failed to send your quote request.");
    } finally {
      setSubmitting(false);
    }
  };

  const parallaxX = (mousePos.x - 0.5) * 20;
  const parallaxY = (mousePos.y - 0.5) * 12;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,700;0,800;0,900;1,700;1,800&family=JetBrains+Mono:wght@300;400;500&display=swap');

        .qs2, .qs2 *, .qs2 *::before, .qs2 *::after { box-sizing: border-box; }
        .qs2 { font-family: 'Space Grotesk', sans-serif; }
        .qs2-display { font-family: 'Playfair Display', serif; }
        .qs2-mono { font-family: 'JetBrains Mono', monospace; }

        @keyframes qs2-rise { from { opacity:0; transform:translateY(48px) scale(0.96); } to { opacity:1; transform:translateY(0) scale(1); } }
        @keyframes qs2-slide-r { from { opacity:0; transform:translateX(-40px); } to { opacity:1; transform:translateX(0); } }
        @keyframes qs2-slide-l { from { opacity:0; transform:translateX(40px); } to { opacity:1; transform:translateX(0); } }
        @keyframes qs2-pulse-ring { 0%,100% { transform:scale(1); opacity:0.7; } 50% { transform:scale(1.5); opacity:0; } }
        @keyframes qs2-shimmer { from { transform:translateX(-200%) skewX(-20deg); } to { transform:translateX(400%) skewX(-20deg); } }
        @keyframes qs2-spin-slow { to { transform:rotate(360deg); } }
        @keyframes qs2-float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-10px); } }
        @keyframes qs2-counter { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
        @keyframes qs2-check-pop { 0% { transform:scale(0) rotate(-180deg); } 60% { transform:scale(1.2) rotate(10deg); } 100% { transform:scale(1) rotate(0deg); } }
        @keyframes qs2-line-draw { from { clip-path:inset(0 100% 0 0); } to { clip-path:inset(0 0% 0 0); } }
        @keyframes qs2-glow-pulse { 0%,100% { opacity:0.4; } 50% { opacity:0.9; } }
        @keyframes qs2-border-flow { 0% { background-position:0% 50%; } 50% { background-position:100% 50%; } 100% { background-position:0% 50%; } }

        .qs2-reveal { opacity:0; }
        .qs2-reveal.in { animation: qs2-rise 0.9s cubic-bezier(0.16,1,0.3,1) forwards; }
        .qs2-reveal-r { opacity:0; }
        .qs2-reveal-r.in { animation: qs2-slide-r 0.8s cubic-bezier(0.16,1,0.3,1) forwards; }
        .qs2-reveal-l { opacity:0; }
        .qs2-reveal-l.in { animation: qs2-slide-l 0.8s cubic-bezier(0.16,1,0.3,1) forwards; }

        .qs2-feat { position:relative; padding:22px 24px 22px 20px; background:#ffffff; border:1px solid rgba(17,17,17,0.08); transition:all 0.4s cubic-bezier(0.16,1,0.3,1); overflow:hidden; box-shadow:0 1px 3px rgba(17,17,17,0.04); }
        .qs2-feat::before { content:''; position:absolute; left:0; top:0; bottom:0; width:3px; background:linear-gradient(180deg,#C41E3A,#D4AF37); transform:scaleY(0); transform-origin:top; transition:transform 0.4s cubic-bezier(0.16,1,0.3,1); }
        .qs2-feat:hover { background:#fff8f8; border-color:rgba(196,30,58,0.25); transform:translateX(6px); box-shadow:0 20px 40px rgba(17,17,17,0.08), 0 0 0 1px rgba(196,30,58,0.1); }
        .qs2-feat:hover::before { transform:scaleY(1); }
        .qs2-feat:hover .qs2-feat-icon { background:linear-gradient(135deg,#C41E3A,#a01830); color:#fff; transform:scale(1.1) rotate(-5deg); }
        .qs2-feat:hover .qs2-feat-stat { color:#b8860b; }
        .qs2-feat-icon { width:44px; height:44px; border-radius:10px; background:rgba(196,30,58,0.1); color:#C41E3A; display:flex; align-items:center; justify-content:center; transition:all 0.4s cubic-bezier(0.16,1,0.3,1); flex-shrink:0; }
        .qs2-feat-stat { font-family:'JetBrains Mono',monospace; font-size:11px; font-weight:500; color:#999; letter-spacing:0.08em; transition:color 0.3s ease; }

        .qs2-input { width:100%; padding:14px 16px; font-family:'Space Grotesk',sans-serif; font-size:14px; font-weight:400; color:#111; background:#ffffff; border:1px solid rgba(17,17,17,0.14); transition:all 0.3s ease; outline:none; }
        .qs2-input::placeholder { color:rgba(17,17,17,0.32); }
        .qs2-input:focus { border-color:#C41E3A; background:#fffafa; box-shadow:0 0 0 4px rgba(196,30,58,0.1), 0 4px 20px rgba(196,30,58,0.06); transform:translateY(-1px); }
        .qs2-input:hover:not(:focus) { border-color:rgba(17,17,17,0.26); background:#fcfcfc; }
        select.qs2-input option { background:#fff; color:#111; }

        .qs2-drop { border:1.5px dashed rgba(17,17,17,0.18); padding:40px 20px; text-align:center; cursor:pointer; background:#fafafa; transition:all 0.35s cubic-bezier(0.16,1,0.3,1); position:relative; overflow:hidden; }
        .qs2-drop:hover { border-color:rgba(196,30,58,0.5); background:rgba(196,30,58,0.04); }
        .qs2-drop.dragging { border-color:#C41E3A; background:rgba(196,30,58,0.08); transform:scale(1.01); }

        .qs2-btn { position:relative; overflow:hidden; width:100%; padding:18px; border:none; font-family:'Space Grotesk',sans-serif; font-size:12px; font-weight:700; letter-spacing:0.18em; text-transform:uppercase; color:#fff; background:linear-gradient(135deg,#C41E3A 0%,#a01830 50%,#C41E3A 100%); background-size:200% 200%; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:10px; transition:all 0.35s cubic-bezier(0.16,1,0.3,1); }
        .qs2-btn:hover:not(:disabled) { background-position:100% 0; transform:translateY(-3px); box-shadow:0 20px 50px rgba(196,30,58,0.35), 0 0 0 1px rgba(196,30,58,0.3); }
        .qs2-btn:active:not(:disabled) { transform:translateY(-1px); }
        .qs2-btn:disabled { opacity:0.5; cursor:not-allowed; }
        .qs2-btn .shim { position:absolute; top:0; left:0; width:30%; height:100%; background:rgba(255,255,255,0.25); transform:translateX(-200%) skewX(-20deg); pointer-events:none; }
        .qs2-btn:hover:not(:disabled) .shim { animation:qs2-shimmer 0.75s ease forwards; }

        .qs2-file-row { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:10px 14px; background:#fafafa; border:1px solid rgba(17,17,17,0.08); animation:qs2-counter 0.3s ease; }
        .qs2-file-row:hover { background:#f4f4f4; }
        .qs2-rm { width:26px; height:26px; border-radius:50%; border:none; background:transparent; color:rgba(17,17,17,0.4); cursor:pointer; display:flex; align-items:center; justify-content:center; flex-shrink:0; transition:all 0.25s ease; }
        .qs2-rm:hover { background:rgba(196,30,58,0.12); color:#C41E3A; transform:rotate(90deg); }

        .qs2-label { display:block; font-size:11px; font-weight:600; letter-spacing:0.14em; text-transform:uppercase; color:rgba(17,17,17,0.55); margin-bottom:10px; }

        @media (max-width:1000px) {
          .qs2-grid { grid-template-columns:1fr !important; gap:48px !important; }
          .qs2-section { padding:80px 20px 100px !important; }
          .qs2-intro { margin-bottom:60px !important; }
        }
        @media (max-width:768px) {
          .qs2-mini-stats { grid-template-columns:1fr !important; }
          .qs2-form-pad { padding:24px 20px 28px !important; }
          .qs2-form-header { padding:24px 20px 20px !important; }
          .qs2-form-header h3 { font-size:26px !important; }
        }
        @media (max-width:560px) {
          .qs2-2col { grid-template-columns:1fr !important; }
          .qs2-section { padding:72px 16px 88px !important; }
          .qs2-feat { padding:18px 16px 18px 14px !important; }
          .qs2-intro { margin-bottom:48px !important; }
        }
        @media (prefers-reduced-motion:reduce) {
          .qs2-reveal,.qs2-reveal-r,.qs2-reveal-l { opacity:1!important; animation:none!important; }
          * { transition:none!important; animation:none!important; }
        }
      `}</style>

      <section
        ref={sectionRef}
        className="qs2 qs2-section"
        id="quote"
        aria-labelledby="quote-h"
        style={{ position: "relative", padding: "120px 24px 140px", background: "#ffffff", overflow: "hidden" }}
      >
        {/* Canvas BG */}
        <canvas ref={canvasRef} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", opacity: 0.9 }} />

        {/* Soft radial gradients (light) */}
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <div style={{
            position: "absolute", top: "-20%", left: "-10%", width: "60%", height: "70%",
            background: "radial-gradient(ellipse, rgba(196,30,58,0.06) 0%, transparent 60%)",
            transform: `translate(${parallaxX * 0.4}px, ${parallaxY * 0.3}px)`,
            animation: "qs2-glow-pulse 8s ease-in-out infinite", transition: "transform 0.5s ease",
          }} />
          <div style={{
            position: "absolute", bottom: "-20%", right: "-10%", width: "55%", height: "65%",
            background: "radial-gradient(ellipse, rgba(212,175,55,0.06) 0%, transparent 60%)",
            transform: `translate(${-parallaxX * 0.3}px, ${-parallaxY * 0.25}px)`,
            animation: "qs2-glow-pulse 11s 2s ease-in-out infinite", transition: "transform 0.5s ease",
          }} />
          <div style={{ position: "absolute", top: "40%", left: "45%", width: "30%", height: "40%", background: "radial-gradient(ellipse, rgba(196,30,58,0.04) 0%, transparent 70%)", animation: "qs2-glow-pulse 6s 1s ease-in-out infinite" }} />
        </div>

        {/* Dotted texture (subtle, like reference image) */}
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, opacity: 0.5, backgroundImage: "radial-gradient(rgba(17,17,17,0.06) 1px, transparent 1px)", backgroundSize: "22px 22px", pointerEvents: "none" }} />

        <div style={{ maxWidth: "1300px", margin: "0 auto", position: "relative", zIndex: 2 }}>

          {/* Intro */}
          <div ref={introRef} className={`qs2-reveal qs2-intro ${introIn ? "in" : ""}`} style={{ textAlign: "center", maxWidth: "760px", margin: "0 auto 100px" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "7px 20px", border: "1px solid rgba(196,30,58,0.3)", background: "rgba(196,30,58,0.05)", marginBottom: "28px", position: "relative", overflow: "hidden" }}>
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#C41E3A", display: "inline-block", position: "relative" }}>
                <span style={{ position: "absolute", inset: "-4px", borderRadius: "50%", border: "1px solid #C41E3A", animation: "qs2-pulse-ring 2s infinite" }} />
              </span>
              <span className="qs2-mono" style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "0.2em", color: "#C41E3A", textTransform: "uppercase" }}>Premium Digitizing Studio</span>
            </div>

            <h2 id="quote-h" className="qs2-display" style={{ fontSize: "clamp(42px,6vw,74px)", fontWeight: 900, lineHeight: 1.0, letterSpacing: "-0.03em", color: "#111111", marginBottom: "10px" }}>
              Start Your
            </h2>
            <h2 className="qs2-display" style={{ fontSize: "clamp(42px,6vw,74px)", fontWeight: 900, lineHeight: 1.0, letterSpacing: "-0.03em", marginBottom: "28px" }}>
              <span style={{ color: "transparent", WebkitTextStroke: "1.5px rgba(196,30,58,0.6)", fontStyle: "italic" }}>Design</span>
              <span style={{ color: "#C41E3A", fontStyle: "italic" }}> Journey</span>
            </h2>

            <div style={{ width: "60px", height: "2px", background: "linear-gradient(90deg,#C41E3A,#D4AF37)", margin: "0 auto 28px", animation: "qs2-line-draw 1.2s 0.3s both" }} />

            <p style={{ fontSize: "17px", lineHeight: 1.8, color: "rgba(17,17,17,0.55)", fontWeight: 300, maxWidth: "560px", margin: "0 auto" }}>
              Upload your artwork. Choose your service. Let our craftsmen transform it into a masterpiece within hours.
            </p>
          </div>

          {/* Two-column */}
          <div className="qs2-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "80px", alignItems: "start" }}>

            {/* LEFT */}
            <div ref={leftRef}>
              <div className={`qs2-reveal-r ${leftIn ? "in" : ""}`} style={{ marginBottom: "40px" }}>
                <h3 className="qs2-display" style={{ fontSize: "clamp(26px,3vw,34px)", fontWeight: 800, color: "#111", marginBottom: "6px", lineHeight: 1.1 }}>
                  Why DigiVector<br /><span style={{ color: "#C41E3A", fontStyle: "italic" }}>Hub</span>
                </h3>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "16px" }}>
                  <div style={{ height: "1px", width: "48px", background: "linear-gradient(90deg,#D4AF37,transparent)" }} />
                  <span className="qs2-mono" style={{ fontSize: "10px", color: "rgba(184,134,11,0.8)", letterSpacing: "0.15em" }}>FIVE PILLARS OF EXCELLENCE</span>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {FEATURES.map((f, i) => (
                  <div
                    key={f.title}
                    className={`qs2-feat qs2-reveal-r ${leftIn ? "in" : ""}`}
                    style={{ animationDelay: `${0.2 + i * 0.1}s` }}
                  >
                    {/* Shimmer on hover */}
                    <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(105deg,transparent 40%,rgba(17,17,17,0.015) 50%,transparent 60%)", pointerEvents: "none" }} />
                    <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                      <div className="qs2-feat-icon"><FeatureIcon name={f.icon} /></div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: "flex", alignItems: "baseline", gap: "10px", marginBottom: "3px" }}>
                          <span style={{ fontSize: "15px", fontWeight: 600, color: "#111", letterSpacing: "-0.01em" }}>{f.title}</span>
                          <span className="qs2-feat-stat">{f.stat}</span>
                        </div>
                        <span style={{ fontSize: "13px", color: "rgba(17,17,17,0.5)", lineHeight: 1.5, fontWeight: 300 }}>{f.description}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Stats row */}
              <div className={`qs2-reveal qs2-mini-stats ${leftIn ? "in" : ""}`} style={{ animationDelay: "0.8s", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1px", marginTop: "32px", border: "1px solid rgba(17,17,17,0.1)", overflow: "hidden" }}>
                {QUOTE_STATS.map(([val, label]) => (
                  <div key={label} style={{ padding: "20px 16px", background: "#fafafa", textAlign: "center", borderRight: "1px solid rgba(17,17,17,0.08)" }}>
                    <div className="qs2-display" style={{ fontSize: "26px", fontWeight: 800, color: "#C41E3A", lineHeight: 1 }}>{val}</div>
                    <div style={{ fontSize: "11px", color: "rgba(17,17,17,0.45)", marginTop: "4px", letterSpacing: "0.06em" }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: Form */}
            <div ref={rightRef} className={`qs2-reveal-l ${rightIn ? "in" : ""}`}>
              <div style={{ position: "relative" }}>
                {/* Glow behind card */}
                <div aria-hidden="true" style={{ position: "absolute", inset: "-30px", background: "radial-gradient(ellipse at 50% 50%, rgba(196,30,58,0.08) 0%, transparent 70%)", filter: "blur(20px)", pointerEvents: "none", transform: `translate(${parallaxX * 0.2}px, ${parallaxY * 0.15}px)`, transition: "transform 0.6s ease" }} />

                {/* Card */}
                <div style={{ position: "relative", background: "#ffffff", border: "1px solid rgba(17,17,17,0.1)", boxShadow: "0 20px 60px rgba(17,17,17,0.08)", transform: `translate(${parallaxX * -0.08}px, ${parallaxY * -0.06}px)`, transition: "transform 0.5s ease" }}>

                  {/* Animated border top */}
                  <div aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: "linear-gradient(90deg,transparent,#C41E3A,#D4AF37,#C41E3A,transparent)", backgroundSize: "300% 100%", animation: "qs2-border-flow 4s linear infinite" }} />

                  {/* Header */}
                  <div className="qs2-form-header" style={{ padding: "32px 36px 28px", borderBottom: "1px solid rgba(17,17,17,0.08)", position: "relative", overflow: "hidden", background: "#fff7f7" }}>
                    <div aria-hidden="true" style={{ position: "absolute", top: "-40%", right: "-10%", width: "200px", height: "200px", borderRadius: "50%", border: "1px solid rgba(196,30,58,0.12)", animation: "qs2-spin-slow 20s linear infinite" }} />
                    <div aria-hidden="true" style={{ position: "absolute", top: "-20%", right: "0%", width: "120px", height: "120px", borderRadius: "50%", border: "1px solid rgba(212,175,55,0.12)", animation: "qs2-spin-slow 14s linear infinite reverse" }} />

                    <div style={{ position: "relative" }}>
                      <span className="qs2-mono" style={{ fontSize: "10px", color: "#C41E3A", letterSpacing: "0.2em", fontWeight: 500, textTransform: "uppercase" }}>[ FREE QUOTE ]</span>
                      <h3 className="qs2-display" style={{ fontSize: "32px", fontWeight: 800, color: "#111", margin: "8px 0 6px", lineHeight: 1.1 }}>
                        Get A <span style={{ color: "#C41E3A", fontStyle: "italic" }}>Quote</span>
                      </h3>
                      <p style={{ fontSize: "13.5px", color: "rgba(17,17,17,0.5)", lineHeight: 1.6, fontWeight: 300 }}>
                        Detailed quote delivered within 24 hours.
                      </p>
                    </div>
                  </div>

                  <div className="qs2-form-pad" style={{ padding: "32px 36px 36px" }}>
                    {submitted ? (
                      <div role="status" style={{ padding: "48px 20px", textAlign: "center" }}>
                        <div style={{ width: "70px", height: "70px", borderRadius: "50%", background: "linear-gradient(135deg,#C41E3A,#a01830)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", animation: "qs2-check-pop 0.7s cubic-bezier(0.34,1.56,0.64,1) both", boxShadow: "0 0 0 12px rgba(196,30,58,0.08), 0 0 0 24px rgba(196,30,58,0.04)" }}>
                          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12l5.5 6L20 6" /></svg>
                        </div>
                        <h4 className="qs2-display" style={{ fontSize: "26px", fontWeight: 800, color: "#111", marginBottom: "10px" }}>Request Received</h4>
                        <p style={{ fontSize: "14px", color: "rgba(17,17,17,0.55)", lineHeight: 1.6 }}>
                          We&apos;ll reach out to <strong style={{ color: "#C41E3A" }}>{form.email || "you"}</strong> within 24 hours.
                        </p>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} noValidate>
                        {/* Full Name */}
                        <div style={{ marginBottom: "20px" }}>
                          <label htmlFor="f-name" className="qs2-label">Full Name <span style={{ color: "#C41E3A" }}>*</span></label>
                          <input id="f-name" name="fullName" type="text" required placeholder="Your full name" value={form.fullName} onChange={handleFieldChange("fullName")} className="qs2-input" />
                        </div>

                        {/* Email + Phone */}
                        <div className="qs2-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "20px" }}>
                          <div>
                            <label htmlFor="f-email" className="qs2-label">Email <span style={{ color: "#C41E3A" }}>*</span></label>
                            <input id="f-email" name="email" type="email" required placeholder="name@company.com" value={form.email} onChange={handleFieldChange("email")} className="qs2-input" />
                          </div>
                          <div>
                            <label htmlFor="f-phone" className="qs2-label">Phone</label>
                            <input id="f-phone" name="phone" type="tel" placeholder="(510) 836-6100" value={form.phone} onChange={handleFieldChange("phone")} className="qs2-input" />
                          </div>
                        </div>

                        {/* Service */}
                        <div style={{ marginBottom: "20px" }}>
                          <label htmlFor="f-service" className="qs2-label">Service Type <span style={{ color: "#C41E3A" }}>*</span></label>
                          <select id="f-service" name="serviceType" required value={form.serviceType} onChange={handleFieldChange("serviceType")} className="qs2-input" style={{ cursor: "pointer", color: form.serviceType ? "#111" : "rgba(17,17,17,0.32)" }}>
                            <option value="" disabled>Select a service</option>
                            {SERVICE_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                          </select>
                        </div>

                        {/* Upload */}
                        <div style={{ marginBottom: "20px" }}>
                          <label htmlFor="f-files" className="qs2-label">Design Files <span style={{ color: "#C41E3A" }}>*</span></label>
                          <div
                            className={`qs2-drop${isDragging ? " dragging" : ""}`}
                            role="button" tabIndex={0}
                            onClick={() => fileInputRef.current?.click()}
                            onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fileInputRef.current?.click(); } }}
                            onDrop={handleDrop}
                            onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
                            onDragLeave={e => { e.preventDefault(); setIsDragging(false); }}
                            aria-label="Upload design files"
                          >
                            <div style={{ width: "52px", height: "52px", margin: "0 auto 14px", borderRadius: "50%", background: "rgba(196,30,58,0.08)", border: "1px solid rgba(196,30,58,0.2)", display: "flex", alignItems: "center", justifyContent: "center", color: "#C41E3A", animation: "qs2-float 3s ease-in-out infinite" }}>
                              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M7 18a4.5 4.5 0 0 1-1-8.9A5.5 5.5 0 0 1 17 6.1 4.5 4.5 0 0 1 17 18H7z" />
                                <path d="M12 11v7" /><path d="M9.5 13.5L12 11l2.5 2.5" />
                              </svg>
                            </div>
                            <p style={{ fontSize: "14px", fontWeight: 600, color: "rgba(17,17,17,0.8)", marginBottom: "4px" }}>Drop files or click to upload</p>
                            <p className="qs2-mono" style={{ fontSize: "11px", color: "rgba(17,17,17,0.4)", letterSpacing: "0.06em" }}>JPG · PNG · PDF · AI · EPS · DST · PES · max {MAX_FILE_SIZE_MB}MB</p>
                            <input ref={fileInputRef} id="f-files" name="files" type="file" accept={ACCEPTED_FILE_TYPES} multiple onChange={e => addFiles(e.target.files)} style={{ display: "none" }} />
                          </div>

                          {fileError && <p role="alert" style={{ marginTop: "8px", fontSize: "12px", color: "#C41E3A" }}>{fileError}</p>}

                          {files.length > 0 && (
                            <ul style={{ listStyle: "none", marginTop: "10px", display: "flex", flexDirection: "column", gap: "6px" }}>
                              {files.map((file, idx) => (
                                <li key={`${file.name}-${idx}`} className="qs2-file-row">
                                  <span style={{ display: "flex", alignItems: "center", gap: "8px", minWidth: 0 }}>
                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(17,17,17,0.45)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 2.5H7a1.5 1.5 0 0 0-1.5 1.5v16A1.5 1.5 0 0 0 7 21.5h10a1.5 1.5 0 0 0 1.5-1.5V8L14 2.5z" /><path d="M13.5 2.5V8H19" /></svg>
                                    <span style={{ fontSize: "12.5px", color: "rgba(17,17,17,0.75)", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{file.name}</span>
                                    <span className="qs2-mono" style={{ fontSize: "11px", color: "rgba(17,17,17,0.4)", flexShrink: 0 }}>{formatBytes(file.size)}</span>
                                  </span>
                                  <button type="button" onClick={() => removeFile(idx)} aria-label={`Remove ${file.name}`} className="qs2-rm">
                                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
                                  </button>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>

                        {/* Details */}
                        <div style={{ marginBottom: "28px" }}>
                          <label htmlFor="f-details" className="qs2-label">Additional Details</label>
                          <textarea id="f-details" name="details" rows={4} placeholder="Describe your project, colors, fabric type, size requirements..." value={form.details} onChange={handleFieldChange("details")} className="qs2-input" style={{ resize: "vertical", minHeight: "110px" }} />
                        </div>

                        {submitError && (
                          <p role="alert" style={{ marginBottom: "16px", fontSize: "13px", color: "#C41E3A", lineHeight: 1.5 }}>
                            {submitError}
                          </p>
                        )}

                        {/* Submit */}
                        <button type="submit" disabled={submitting} className="qs2-btn">
                          <span className="shim" aria-hidden="true" />
                          <span style={{ position: "relative" }}>{submitting ? "Processing…" : "Get Your Free Quote"}</span>
                          {!submitting && (
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" style={{ position: "relative", transition: "transform 0.3s ease" }}>
                              <path d="M2 7h10M7.5 2.5L12 7l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                        </button>

                        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", marginTop: "16px" }}>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(17,17,17,0.4)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="10.5" width="14" height="9.5" rx="1.5" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" /></svg>
                          <span style={{ fontSize: "12px", color: "rgba(17,17,17,0.4)", letterSpacing: "0.04em" }}>Your information is encrypted &amp; secure</span>
                        </div>
                      </form>
                    )}
                  </div>

                  {/* Corner accent */}
                  <div aria-hidden="true" style={{ position: "absolute", bottom: 0, right: 0, width: "48px", height: "48px", background: "linear-gradient(135deg,transparent 50%,rgba(212,175,55,0.18) 50%)", pointerEvents: "none" }} />
                  <div aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, width: "48px", height: "48px", background: "linear-gradient(315deg,transparent 50%,rgba(196,30,58,0.12) 50%)", pointerEvents: "none" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}