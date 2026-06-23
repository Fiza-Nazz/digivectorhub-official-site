"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BUSINESS, FOOTER_COMPANY_LINKS, FOOTER_SERVICE_LINKS, SITE_STATS } from "@/lib/site-data";

const MARQUEE = [
  "EMBROIDERY DIGITIZING",
  "VECTOR ART",
  "CUSTOM PATCHES",
  "24H TURNAROUND",
  "USA-BASED",
  "FREE REVISIONS",
  "DST · PES · EXP",
  "AI · EPS · SVG",
];

/* ── icons ── */
type IconName = "mail" | "phone" | "pin" | "arrow" | "check" | "lock" | "shield" | "clock";
function I({ n, size = 16 }: { n: IconName; size?: number }) {
  const p = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none" as const,
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };
  switch (n) {
    case "mail":
      return <svg {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>;
    case "phone":
      return <svg {...p}><path d="M5 4h3.2l1.6 4.4-2 1.6a13 13 0 006.2 6.2l1.6-2 4.4 1.6V19a2 2 0 01-2 2C10.5 21 3 13.5 3 6a2 2 0 012-2z" /></svg>;
    case "pin":
      return <svg {...p}><path d="M12 21s-7-6.1-7-11.5A7 7 0 0119 9.5C19 14.9 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.4" /></svg>;
    case "arrow":
      return <svg {...p}><path d="M2 7h10M7.5 2.5L12 7l-4.5 4.5" /></svg>;
    case "check":
      return <svg {...p}><path d="M4 12l5.5 6L20 6" /></svg>;
    case "lock":
      return <svg {...p}><rect x="5" y="10.5" width="14" height="9.5" rx="1.5" /><path d="M8 10.5V7.5a4 4 0 018 0v3" /></svg>;
    case "shield":
      return <svg {...p}><path d="M12 2.5l8 4v6c0 5-3.5 7.8-8 9-4.5-1.2-8-4-8-9v-6l8-4z" /></svg>;
    case "clock":
      return <svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></svg>;
    default:
      return null;
  }
}

function useInView<T extends HTMLElement>(th = 0.1) {
  const ref = useRef<T>(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const o = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setV(true);
        o.disconnect();
      }
    }, { threshold: th });
    o.observe(el);
    return () => o.disconnect();
  }, [th]);
  return { ref, inView: v };
}

function useCountUp(target: number, active: boolean, dec = 0, ms = 1300) {
  const [val, setVal] = useState(0);
  const raf = useRef<number>(0);
  useEffect(() => {
    if (!active) return;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / ms);
      setVal(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [active, target, ms]);
  return val.toFixed(dec);
}

function FooterLink({ href, label }: { href: string; label: string }) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className="ft7-lnk">
        {label}
      </Link>
    );
  }
  return (
    <a href={href} className="ft7-lnk">
      {label}
    </a>
  );
}

export default function Footer() {
  const footRef = useRef<HTMLElement>(null);
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 });

  const { ref: topRef, inView: topIn } = useInView<HTMLDivElement>(0.2);
  const { ref: midRef, inView: midIn } = useInView<HTMLDivElement>(0.1);
  const { ref: stRef, inView: stIn } = useInView<HTMLDivElement>(0.5);

  useEffect(() => {
    const h = (e: MouseEvent) => {
      const s = footRef.current;
      if (!s) return;
      const r = s.getBoundingClientRect();
      setMouse({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height });
    };
    window.addEventListener("mousemove", h, { passive: true });
    return () => window.removeEventListener("mousemove", h);
  }, []);
  const px = (mouse.x - 0.5) * 22;
  const py = (mouse.y - 0.5) * 12;

  const designsStat = useCountUp(SITE_STATS.designsDelivered, stIn, 0);
  const clientsStat = useCountUp(SITE_STATS.happyClients, stIn, 0);
  const satisfactionStat = useCountUp(SITE_STATS.satisfaction, stIn, 0);
  const turnaroundStat = useCountUp(SITE_STATS.turnaroundHours, stIn, 0);

  const footerStats = [
    { v: designsStat, sx: "+", l: "Designs Delivered" },
    { v: clientsStat, sx: "+", l: "Happy Clients" },
    { v: satisfactionStat, sx: "%", l: "Satisfaction" },
    { v: turnaroundStat, sx: "h", l: "Turnaround" },
  ];

  const trustItems: { n: IconName; l: string }[] = [
    { n: "shield", l: "USA-Based Studio" },
    { n: "check", l: `${SITE_STATS.satisfactionLabel} Satisfaction` },
    { n: "phone", l: BUSINESS.hours },
    { n: "lock", l: "Free Revisions" },
    { n: "clock", l: `${SITE_STATS.turnaroundLabel} Delivery` },
    { n: "pin", l: BUSINESS.locationShort },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,700;0,800;0,900;1,700;1,800&family=JetBrains+Mono:wght@400;500&display=swap');
        *,*::before,*::after{box-sizing:border-box;}
        .ft7{font-family:'Space Grotesk',sans-serif;}

        @keyframes ft7-up{from{opacity:0;transform:translateY(36px);}to{opacity:1;transform:translateY(0);}}
        @keyframes ft7-bar{0%,100%{background-position:0% 50%;}50%{background-position:100% 50%;}}
        @keyframes ft7-mq{from{transform:translateX(0);}to{transform:translateX(-50%);}}
        @keyframes ft7-glow{0%,100%{opacity:.25;}50%{opacity:.6;}}
        @keyframes ft7-shim{from{transform:translateX(-200%) skewX(-20deg);}to{transform:translateX(400%) skewX(-20deg);}}
        @keyframes ft7-pulse{0%,100%{transform:scale(1);opacity:.7;}50%{transform:scale(1.8);opacity:0;}}

        .ft7-in{animation:ft7-up .8s cubic-bezier(.16,1,.3,1) both;}

        .ft7-bar{height:3px;background:linear-gradient(90deg,#C41E3A,#D4AF37,#C41E3A);background-size:200%;animation:ft7-bar 5s linear infinite;}

        .ft7-cta-strip{background:#111;padding:52px 40px;position:relative;overflow:hidden;}
        .ft7-cta-strip::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 80% 50%,rgba(196,30,58,.3),transparent 60%);pointer-events:none;}
        .ft7-cta-strip::after{content:'';position:absolute;bottom:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(212,175,55,.5),transparent);}

        .ft7-btn{position:relative;overflow:hidden;display:inline-flex;align-items:center;gap:10px;
          padding:15px 30px;border:none;cursor:pointer;text-decoration:none;
          background:linear-gradient(135deg,#C41E3A,#a01830,#C41E3A);background-size:200%;
          color:#fff;font-family:'Space Grotesk',sans-serif;font-size:11.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;
          transition:all .35s cubic-bezier(.16,1,.3,1);}
        .ft7-btn:hover{background-position:100% 0;transform:translateY(-3px);box-shadow:0 20px 44px rgba(196,30,58,.5);}
        .ft7-btn-shim{position:absolute;top:0;left:0;width:30%;height:100%;background:rgba(255,255,255,.2);transform:translateX(-200%) skewX(-20deg);pointer-events:none;}
        .ft7-btn:hover .ft7-btn-shim{animation:ft7-shim .7s ease forwards;}

        .ft7-stats{display:grid;grid-template-columns:repeat(4,1fr);}
        .ft7-sc{padding:26px 10px;text-align:center;border-right:1px solid rgba(255,255,255,.08);position:relative;transition:background .3s;}
        .ft7-sc:last-child{border-right:none;}
        .ft7-sc:hover{background:rgba(255,255,255,.04);}
        .ft7-sc::after{content:'';position:absolute;bottom:0;left:50%;width:0;height:2px;background:linear-gradient(90deg,#C41E3A,#D4AF37);transition:width .4s cubic-bezier(.16,1,.3,1);transform:translateX(-50%);}
        .ft7-sc:hover::after{width:44%;}
        .ft7-sv{font-family:'Playfair Display',serif;font-size:clamp(24px,2.8vw,34px);font-weight:800;color:#fff;line-height:1;}
        .ft7-sv span{color:#D4AF37;}
        .ft7-sl{font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,.4);margin-top:7px;font-family:'JetBrains Mono',monospace;}

        .ft7-body{background:#fff;padding:56px 40px 0;}

        .ft7-lnk{display:inline-flex;color:rgba(17,17,17,.6);font-size:14px;text-decoration:none;padding:4px 0;transition:color .2s ease;position:relative;}
        .ft7-lnk::after{content:'';position:absolute;left:0;bottom:0;width:0;height:1px;background:#D4AF37;transition:width .3s cubic-bezier(.16,1,.3,1);}
        .ft7-lnk:hover{color:#C41E3A;}
        .ft7-lnk:hover::after{width:100%;}
        .ft7-ct{font-size:10.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:rgba(17,17,17,.45);margin-bottom:18px;display:block;}

        .ft7-cr{display:flex;align-items:center;gap:11px;font-size:13px;color:rgba(17,17,17,.62);text-decoration:none;padding:5px 0;transition:color .25s;}
        a.ft7-cr:hover{color:#C41E3A;}
        a.ft7-cr:hover .ft7-ci{background:#C41E3A;color:#fff;border-color:transparent;}
        .ft7-ci{width:30px;height:30px;flex-shrink:0;display:flex;align-items:center;justify-content:center;border:1px solid rgba(17,17,17,.12);color:#C41E3A;background:#fff;transition:all .25s ease;}

        .ft7-quote{background:#111;padding:28px 26px;position:relative;overflow:hidden;}
        .ft7-quote::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,#C41E3A,#D4AF37);}
        .ft7-quote-btn{display:inline-flex;align-items:center;gap:8px;margin-top:18px;padding:12px 22px;
          background:linear-gradient(135deg,#C41E3A,#a01830);color:#fff;font-size:11px;font-weight:700;
          letter-spacing:.12em;text-transform:uppercase;text-decoration:none;transition:opacity .25s;}
        .ft7-quote-btn:hover{opacity:.9;}

        .ft7-trust{display:flex;gap:0;border-top:1px solid rgba(17,17,17,.08);border-bottom:1px solid rgba(17,17,17,.08);}
        .ft7-tc{flex:1;display:flex;align-items:center;justify-content:center;gap:7px;padding:16px 8px;border-right:1px solid rgba(17,17,17,.08);font-size:11px;font-weight:600;color:rgba(17,17,17,.55);letter-spacing:.02em;transition:background .25s,color .25s;cursor:default;}
        .ft7-tc:last-child{border-right:none;}
        .ft7-tc:hover{background:#fdf8f5;color:#C41E3A;}
        .ft7-tc svg{color:#C41E3A;flex-shrink:0;}

        .ft7-mwrap{overflow:hidden;-webkit-mask-image:linear-gradient(to right,transparent,black 5%,black 95%,transparent);mask-image:linear-gradient(to right,transparent,black 5%,black 95%,transparent);background:#111;padding:14px 0;}
        .ft7-mtrack{display:flex;gap:44px;width:max-content;animation:ft7-mq 30s linear infinite;}
        .ft7-mtrack:hover{animation-play-state:paused;}
        .ft7-mi{flex-shrink:0;font-family:'JetBrains Mono',monospace;font-size:10px;font-weight:500;letter-spacing:.14em;color:rgba(255,255,255,.35);display:flex;align-items:center;gap:12px;}

        .ft7-legal{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:20px 40px;font-size:12px;color:rgba(17,17,17,.38);background:#fff;border-top:1px solid rgba(17,17,17,.08);}
        .ft7-ll{color:rgba(17,17,17,.42);text-decoration:none;transition:color .2s;}
        .ft7-ll:hover{color:#C41E3A;}

        @media(max-width:900px){
          .ft7-cta-strip{padding:36px 24px;}
          .ft7-cta-strip .ft7-cr2{flex-direction:column;align-items:flex-start!important;}
          .ft7-stats{grid-template-columns:1fr 1fr!important;}
          .ft7-sc:nth-child(2){border-right:none;}
          .ft7-body{padding:40px 24px 0;}
          .ft7-grid{grid-template-columns:1fr 1fr!important;}
          .ft7-trust{flex-wrap:wrap;}
          .ft7-tc{flex-basis:33.33%;border-bottom:1px solid rgba(17,17,17,.08);}
          .ft7-legal{flex-direction:column;align-items:flex-start!important;padding:16px 24px;gap:10px;}
        }
        @media(max-width:540px){
          .ft7-grid{grid-template-columns:1fr!important;}
          .ft7-tc{flex-basis:50%;}
        }
        @media(prefers-reduced-motion:reduce){
          .ft7-in{animation:none!important;opacity:1!important;}
          .ft7-mtrack{animation:none!important;}
          *{transition:none!important;}
        }
      `}</style>

      <footer ref={footRef} className="ft7" style={{ position: "relative", overflow: "hidden" }}>
        <div className="ft7-bar" aria-hidden="true" />

        <div className="ft7-cta-strip">
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: "-40%",
              right: "8%",
              width: "380px",
              height: "380px",
              borderRadius: "50%",
              background: "radial-gradient(circle,rgba(212,175,55,.12),transparent 70%)",
              transform: `translate(${px * 0.4}px,${py * 0.3}px)`,
              animation: "ft7-glow 8s ease-in-out infinite",
              transition: "transform .5s ease",
              pointerEvents: "none",
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: "radial-gradient(rgba(255,255,255,.06) 1px,transparent 1px)",
              backgroundSize: "22px 22px",
              pointerEvents: "none",
            }}
          />

          <div
            ref={topRef}
            className={`ft7-cr2 ft7-in ${topIn ? "" : "opacity-0"}`}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "28px",
              position: "relative",
              zIndex: 2,
              animationDelay: "0s",
              opacity: topIn ? undefined : 0,
            }}
          >
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
                <span style={{ width: "6px", height: "6px", background: "#D4AF37", display: "inline-block", position: "relative", flexShrink: 0 }}>
                  <span style={{ position: "absolute", inset: "-4px", border: "1px solid #D4AF37", animation: "ft7-pulse 2s infinite" }} />
                </span>
                <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "9.5px", color: "rgba(212,175,55,.9)", letterSpacing: ".22em", textTransform: "uppercase" }}>
                  Premium Digitizing Studio · {BUSINESS.locationShort}
                </span>
              </div>
              <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(26px,3.6vw,42px)", fontWeight: 900, lineHeight: 1.1, color: "#fff", letterSpacing: "-.025em", margin: 0 }}>
                Bring Your Designs <span style={{ color: "#D4AF37", fontStyle: "italic" }}>To Life</span>
              </h2>
              <p style={{ marginTop: "12px", maxWidth: "440px", fontSize: "14px", lineHeight: 1.7, color: "rgba(255,255,255,.5)", fontWeight: 300 }}>
                Machine-ready embroidery files, vector art, and custom patches — {SITE_STATS.turnaroundLabel} standard turnaround.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", alignItems: "flex-end", flexShrink: 0 }}>
              <Link href="/contact-us" className="ft7-btn">
                <span className="ft7-btn-shim" aria-hidden="true" />
                <span style={{ position: "relative" }}>Start Your Order</span>
                <span style={{ position: "relative" }}><I n="arrow" size={14} /></span>
              </Link>
              <a
                href={BUSINESS.phoneHref}
                style={{ display: "flex", alignItems: "center", gap: "7px", fontSize: "13px", color: "rgba(255,255,255,.45)", textDecoration: "none", transition: "color .2s" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#D4AF37")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,.45)")}
              >
                <I n="phone" size={13} /> {BUSINESS.phone}
              </a>
            </div>
          </div>

          <div ref={stRef} className="ft7-stats" style={{ marginTop: "36px", position: "relative", zIndex: 2, borderTop: "1px solid rgba(255,255,255,.08)" }}>
            {footerStats.map(({ v, sx, l }) => (
              <div key={l} className="ft7-sc">
                <div className="ft7-sv">
                  {Number(v).toLocaleString()}
                  <span>{sx}</span>
                </div>
                <div className="ft7-sl">{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div ref={midRef} className="ft7-body">
          <div className="ft7-grid" style={{ display: "grid", gridTemplateColumns: "1.3fr .7fr .7fr 1fr", gap: "44px", paddingBottom: "48px" }}>
            <div className="ft7-in" style={{ animationDelay: midIn ? "0s" : "", opacity: midIn ? undefined : 0 }}>
              <div style={{ marginBottom: "18px" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logo.png"
                  alt={BUSINESS.name}
                  style={{ height: "82px", width: "auto", maxWidth: "260px", display: "block", objectFit: "contain", mixBlendMode: "multiply" }}
                />
              </div>
              <p style={{ fontSize: "13px", lineHeight: 1.72, color: "rgba(17,17,17,.52)", fontWeight: 300, maxWidth: "256px", marginBottom: "20px" }}>
                Professional embroidery digitizing, vector art, and custom patches for businesses and brands across the USA.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
                <a href={BUSINESS.emailHref} className="ft7-cr">
                  <span className="ft7-ci"><I n="mail" size={14} /></span>
                  <span>{BUSINESS.email}</span>
                </a>
                <a href={BUSINESS.phoneHref} className="ft7-cr">
                  <span className="ft7-ci"><I n="phone" size={14} /></span>
                  <span>{BUSINESS.phone}</span>
                </a>
                <div className="ft7-cr" style={{ cursor: "default" }}>
                  <span className="ft7-ci"><I n="pin" size={14} /></span>
                  <span>{BUSINESS.address}</span>
                </div>
              </div>
            </div>

            <div className="ft7-in" style={{ animationDelay: midIn ? ".08s" : "", opacity: midIn ? undefined : 0 }}>
              <span className="ft7-ct">Services</span>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "3px" }}>
                {FOOTER_SERVICE_LINKS.map((l) => (
                  <li key={l.label}>
                    <FooterLink href={l.href} label={l.label} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="ft7-in" style={{ animationDelay: midIn ? ".15s" : "", opacity: midIn ? undefined : 0 }}>
              <span className="ft7-ct">Company</span>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "3px" }}>
                {FOOTER_COMPANY_LINKS.map((l) => (
                  <li key={l.label}>
                    <FooterLink href={l.href} label={l.label} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="ft7-in" style={{ animationDelay: midIn ? ".22s" : "", opacity: midIn ? undefined : 0 }}>
              <div className="ft7-quote">
                <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "9px", color: "#D4AF37", letterSpacing: ".2em", textTransform: "uppercase" }}>
                  Get a Quote
                </span>
                <div style={{ fontFamily: "'Playfair Display',serif", fontSize: "18px", fontWeight: 800, color: "#fff", margin: "8px 0 6px", lineHeight: 1.2 }}>
                  Ready to <span style={{ color: "#D4AF37", fontStyle: "italic" }}>Start?</span>
                </div>
                <p style={{ fontSize: "12px", color: "rgba(255,255,255,.45)", lineHeight: 1.6, marginBottom: "0", fontWeight: 300 }}>
                  Upload your artwork on our contact page. We reply within a few hours with pricing and turnaround.
                </p>
                <Link href="/contact-us" className="ft7-quote-btn">
                  Contact Us <I n="arrow" size={12} />
                </Link>
                <div style={{ marginTop: "14px", paddingTop: "14px", borderTop: "1px solid rgba(255,255,255,.08)", display: "flex", alignItems: "center", gap: "6px", fontSize: "11px", color: "rgba(255,255,255,.35)" }}>
                  <I n="lock" size={11} /> Your files stay private
                </div>
              </div>
            </div>
          </div>

          <div className="ft7-trust">
            {trustItems.map(({ n, l }) => (
              <div key={l} className="ft7-tc">
                <I n={n} size={15} />
                <span>{l}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="ft7-mwrap">
          <div className="ft7-mtrack">
            {[...MARQUEE, ...MARQUEE, ...MARQUEE].map((t, i) => (
              <span key={`${t}-${i}`} className="ft7-mi">
                {t} <span style={{ color: "#C41E3A" }}>◆</span>
              </span>
            ))}
          </div>
        </div>

        <div className="ft7-legal">
          <span>© {new Date().getFullYear()} {BUSINESS.name} · {BUSINESS.locationShort}</span>
          <Link href="/contact-us" className="ft7-ll">
            Contact Support
          </Link>
        </div>
      </footer>
    </>
  );
}
