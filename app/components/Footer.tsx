"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BUSINESS, FOOTER_COMPANY_LINKS, FOOTER_SERVICE_LINKS, SITE_STATS } from "@/lib/site-data";

/* ── icons ── */
type IconName = "mail" | "phone" | "pin" | "arrow" | "check" | "lock" | "shield" | "clock" | "star";
function I({ n, size = 16 }: { n: IconName; size?: number }) {
  const p = {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none" as const,
    stroke: "currentColor", strokeWidth: 1.6,
    strokeLinecap: "round" as const, strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };
  switch (n) {
    case "mail":   return <svg {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>;
    case "phone":  return <svg {...p}><path d="M5 4h3.2l1.6 4.4-2 1.6a13 13 0 006.2 6.2l1.6-2 4.4 1.6V19a2 2 0 01-2 2C10.5 21 3 13.5 3 6a2 2 0 012-2z"/></svg>;
    case "pin":    return <svg {...p}><path d="M12 21s-7-6.1-7-11.5A7 7 0 0119 9.5C19 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.4"/></svg>;
    case "arrow":  return <svg {...p}><path d="M5 12h14M13 6l6 6-6 6"/></svg>;
    case "check":  return <svg {...p}><path d="M4 12l5.5 6L20 6"/></svg>;
    case "lock":   return <svg {...p}><rect x="5" y="10.5" width="14" height="9.5" rx="1.5"/><path d="M8 10.5V7.5a4 4 0 018 0v3"/></svg>;
    case "shield": return <svg {...p}><path d="M12 2.5l8 4v6c0 5-3.5 7.8-8 9-4.5-1.2-8-4-8-9v-6l8-4z"/></svg>;
    case "clock":  return <svg {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>;
    case "star":   return <svg {...p} fill="currentColor" stroke="none"><path d="M12 2l2.9 6.3L22 9.3l-5 5 1.2 7L12 18l-6.2 3.3L7 14.3l-5-5 7.1-1L12 2z"/></svg>;
    default:       return null;
  }
}

function useInView<T extends HTMLElement>(th = 0.1) {
  const ref = useRef<T>(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); o.disconnect(); } }, { threshold: th });
    o.observe(el); return () => o.disconnect();
  }, [th]);
  return { ref, inView: v };
}

function useCountUp(target: number, active: boolean, dec = 0, ms = 1400) {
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
  const cls = "pf-nav-link";
  if (href.startsWith("/")) return <Link href={href} className={cls}>{label}</Link>;
  return <a href={href} className={cls}>{label}</a>;
}

export default function Footer() {
  const { ref: heroRef, inView: heroIn } = useInView<HTMLDivElement>(0.15);
  const { ref: bodyRef, inView: bodyIn } = useInView<HTMLDivElement>(0.08);
  const { ref: stRef,  inView: stIn  } = useInView<HTMLDivElement>(0.4);

  const dv = useCountUp(SITE_STATS.designsDelivered,  stIn, 0);
  const cv = useCountUp(SITE_STATS.happyClients,       stIn, 0);
  const sv = useCountUp(SITE_STATS.satisfaction,       stIn, 0);
  const tv = useCountUp(SITE_STATS.turnaroundHours,    stIn, 0);

  const stats = [
    { v: dv, suf: "K+", label: "Designs Delivered" },
    { v: cv, suf: "+",  label: "Happy Clients" },
    { v: sv, suf: "%",  label: "Satisfaction Rate" },
    { v: tv, suf: "h",  label: "Avg. Turnaround" },
  ];

  const badges = [
    { icon: "shield" as IconName, text: "USA-Based Studio" },
    { icon: "check"  as IconName, text: `${SITE_STATS.satisfactionLabel} Satisfaction` },
    { icon: "clock"  as IconName, text: `${SITE_STATS.turnaroundLabel} Delivery` },
    { icon: "lock"   as IconName, text: "Free Revisions" },
  ];

  return (
    <>
      <style>{`
        /* ── reset ── */
        .pf *,.pf *::before,.pf *::after{box-sizing:border-box;margin:0;padding:0;}
        .pf{font-family:var(--font-body,'Inter',sans-serif);background:#080808;color:#fff;}

        /* ── keyframes ── */
        @keyframes pf-rise{from{opacity:0;transform:translateY(28px);}to{opacity:1;transform:translateY(0);}}
        @keyframes pf-fade{from{opacity:0;}to{opacity:1;}}
        @keyframes pf-shimmer{0%{background-position:200% center;}100%{background-position:-200% center;}}
        @keyframes pf-breathe{0%,100%{opacity:.18;}50%{opacity:.38;}}
        @keyframes pf-spin-slow{from{transform:rotate(0deg);}to{transform:rotate(360deg);}};

        /* ── top gradient bar ── */
        .pf-topbar{height:2px;background:linear-gradient(90deg,transparent 0%,#8B0000 20%,#C41E3A 40%,#D4AF37 60%,#C41E3A 80%,transparent 100%);}

        /* ── HERO BAND ── */
        .pf-hero{
          position:relative;overflow:hidden;
          padding:80px 64px 0;
          background:#080808;
        }
        .pf-hero-bg{
          position:absolute;inset:0;pointer-events:none;
          background:
            radial-gradient(ellipse 60% 80% at 100% 0%,rgba(196,30,58,.13) 0%,transparent 70%),
            radial-gradient(ellipse 40% 60% at 0% 100%,rgba(212,175,55,.07) 0%,transparent 60%);
        }
        .pf-hero-grid{
          position:absolute;inset:0;pointer-events:none;
          background-image:
            linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px),
            linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px);
          background-size:48px 48px;
        }
        .pf-hero-inner{
          position:relative;z-index:2;
          display:grid;grid-template-columns:1fr auto;gap:48px;align-items:center;
        }

        /* eyebrow */
        .pf-eyebrow{
          display:inline-flex;align-items:center;gap:10px;
          margin-bottom:20px;
          padding:6px 14px 6px 10px;
          border:1px solid rgba(212,175,55,.2);
          background:rgba(212,175,55,.05);
        }
        .pf-eyebrow-dot{
          width:6px;height:6px;border-radius:50%;
          background:#D4AF37;
          box-shadow:0 0 8px rgba(212,175,55,.7);
          flex-shrink:0;
        }
        .pf-eyebrow-text{
          font-size:10px;letter-spacing:.22em;text-transform:uppercase;
          color:rgba(212,175,55,.85);font-weight:600;
        }

        /* headline */
        .pf-headline{
          font-family:var(--font-heading,'Georgia',serif);
          font-size:clamp(32px,4vw,54px);
          font-weight:900;line-height:1.05;
          letter-spacing:-.03em;
          color:#fff;
        }
        .pf-headline-gold{
          background:linear-gradient(135deg,#D4AF37 0%,#f0d070 40%,#D4AF37 70%,#b8942a 100%);
          background-size:300% auto;
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;
          background-clip:text;
          animation:pf-shimmer 6s linear infinite;
        }
        .pf-sub{
          margin-top:14px;font-size:14px;line-height:1.75;
          color:rgba(255,255,255,.42);font-weight:300;max-width:420px;
        }

        /* CTA buttons */
        .pf-cta-wrap{display:flex;flex-direction:column;align-items:flex-end;gap:14px;flex-shrink:0;}
        .pf-btn-primary{
          position:relative;overflow:hidden;
          display:inline-flex;align-items:center;gap:10px;
          padding:16px 32px;
          background:#C41E3A;
          color:#fff;font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;
          text-decoration:none;border:none;cursor:pointer;
          transition:background .3s,transform .3s,box-shadow .3s;
        }
        .pf-btn-primary::before{
          content:'';position:absolute;inset:0;
          background:linear-gradient(135deg,rgba(255,255,255,.15) 0%,transparent 60%);
          opacity:0;transition:opacity .3s;
        }
        .pf-btn-primary:hover{background:#a01830;transform:translateY(-2px);box-shadow:0 16px 40px rgba(196,30,58,.4);}
        .pf-btn-primary:hover::before{opacity:1;}
        .pf-btn-secondary{
          display:inline-flex;align-items:center;gap:8px;
          font-size:12px;color:rgba(255,255,255,.4);text-decoration:none;
          transition:color .25s;letter-spacing:.04em;
        }
        .pf-btn-secondary:hover{color:#D4AF37;}

        /* ── STATS ROW ── */
        .pf-stats{
          display:grid;grid-template-columns:repeat(4,1fr);
          margin-top:56px;
          border-top:1px solid rgba(255,255,255,.06);
        }
        .pf-stat{
          padding:32px 24px;text-align:center;
          border-right:1px solid rgba(255,255,255,.06);
          position:relative;transition:background .35s;
        }
        .pf-stat:last-child{border-right:none;}
        .pf-stat:hover{background:rgba(255,255,255,.025);}
        .pf-stat-val{
          font-family:var(--font-heading,'Georgia',serif);
          font-size:clamp(28px,3vw,42px);font-weight:900;
          color:#fff;line-height:1;letter-spacing:-.03em;
        }
        .pf-stat-val em{font-style:normal;color:#D4AF37;}
        .pf-stat-bar{width:24px;height:2px;background:#C41E3A;margin:10px auto 8px;transition:width .4s;}
        .pf-stat:hover .pf-stat-bar{width:40px;}
        .pf-stat-label{font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.35);font-weight:500;}

        /* ── DIVIDER ── */
        .pf-divider{height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.08) 30%,rgba(255,255,255,.08) 70%,transparent);}

        /* ── BODY ── */
        .pf-body{padding:56px 64px 48px;background:#080808;}
        .pf-body-grid{
          display:grid;
          grid-template-columns:1.5fr .8fr .8fr 1.1fr;
          gap:52px;
        }

        /* brand col */
        .pf-brand-logo{height:72px;width:auto;max-width:200px;object-fit:contain;filter:brightness(0) invert(1);opacity:.88;}
        .pf-brand-desc{font-size:13px;line-height:1.8;color:rgba(255,255,255,.38);font-weight:300;margin-top:18px;max-width:240px;}
        .pf-contact-list{margin-top:24px;display:flex;flex-direction:column;gap:10px;}
        .pf-contact-item{
          display:flex;align-items:center;gap:11px;
          font-size:13px;color:rgba(255,255,255,.55);
          text-decoration:none;transition:color .25s;
        }
        a.pf-contact-item:hover{color:#D4AF37;}
        .pf-contact-icon{
          width:32px;height:32px;flex-shrink:0;
          display:flex;align-items:center;justify-content:center;
          border:1px solid rgba(255,255,255,.1);
          color:rgba(212,175,55,.7);
          transition:all .25s;
        }
        a.pf-contact-item:hover .pf-contact-icon{
          border-color:rgba(212,175,55,.4);
          color:#D4AF37;
          background:rgba(212,175,55,.06);
        }

        /* nav cols */
        .pf-col-title{
          font-size:9.5px;letter-spacing:.2em;text-transform:uppercase;
          color:rgba(255,255,255,.28);font-weight:600;
          margin-bottom:20px;display:block;
        }
        .pf-nav-link{
          display:block;font-size:13.5px;color:rgba(255,255,255,.5);
          text-decoration:none;padding:5px 0;
          transition:color .22s,transform .22s;
          position:relative;
        }
        .pf-nav-link::before{
          content:'';position:absolute;left:0;top:50%;transform:translateY(-50%);
          width:0;height:1px;background:#D4AF37;transition:width .3s;
        }
        .pf-nav-link:hover{color:#fff;transform:translateX(12px);}
        .pf-nav-link:hover::before{width:8px;}

        /* quote card */
        .pf-card{
          background:#111;
          border:1px solid rgba(255,255,255,.07);
          padding:28px 24px;position:relative;overflow:hidden;
        }
        .pf-card::before{
          content:'';position:absolute;top:0;left:0;right:0;height:2px;
          background:linear-gradient(90deg,#C41E3A,#D4AF37,#C41E3A);
          background-size:200%;animation:pf-shimmer 4s linear infinite;
        }
        .pf-card-tag{font-size:9px;letter-spacing:.22em;text-transform:uppercase;color:#D4AF37;font-weight:700;}
        .pf-card-title{
          font-family:var(--font-heading,'Georgia',serif);
          font-size:22px;font-weight:800;color:#fff;
          line-height:1.15;margin:10px 0 8px;
        }
        .pf-card-title span{color:#D4AF37;}
        .pf-card-body{font-size:12px;color:rgba(255,255,255,.38);line-height:1.7;font-weight:300;}
        .pf-card-btn{
          display:inline-flex;align-items:center;gap:8px;
          margin-top:18px;padding:11px 20px;
          background:transparent;
          border:1px solid rgba(196,30,58,.6);
          color:#C41E3A;font-size:11px;font-weight:700;
          letter-spacing:.13em;text-transform:uppercase;
          text-decoration:none;transition:all .28s;
        }
        .pf-card-btn:hover{background:#C41E3A;color:#fff;border-color:#C41E3A;}
        .pf-card-footer{
          margin-top:18px;padding-top:16px;
          border-top:1px solid rgba(255,255,255,.07);
          display:flex;align-items:center;gap:7px;
          font-size:11px;color:rgba(255,255,255,.28);
        }

        /* ── BADGES STRIP ── */
        .pf-badges{
          display:grid;grid-template-columns:repeat(4,1fr);
          border-top:1px solid rgba(255,255,255,.06);
          border-bottom:1px solid rgba(255,255,255,.06);
        }
        .pf-badge{
          display:flex;align-items:center;justify-content:center;gap:9px;
          padding:20px 16px;
          border-right:1px solid rgba(255,255,255,.06);
          font-size:11.5px;font-weight:600;color:rgba(255,255,255,.45);
          letter-spacing:.03em;
          transition:background .28s,color .28s;cursor:default;
        }
        .pf-badge:last-child{border-right:none;}
        .pf-badge:hover{background:rgba(255,255,255,.03);color:rgba(255,255,255,.8);}
        .pf-badge svg{color:#C41E3A;flex-shrink:0;}

        /* ── BOTTOM BAR ── */
        .pf-bottom{
          display:flex;align-items:center;justify-content:space-between;gap:20px;
          padding:20px 64px;
          border-top:1px solid rgba(255,255,255,.06);
          background:#080808;
        }
        .pf-bottom-left{font-size:12px;color:rgba(255,255,255,.28);letter-spacing:.02em;}
        .pf-bottom-right{display:flex;align-items:center;gap:24px;}
        .pf-bottom-link{
          font-size:12px;color:rgba(255,255,255,.3);text-decoration:none;
          transition:color .22s;letter-spacing:.02em;
        }
        .pf-bottom-link:hover{color:#D4AF37;}

        /* ── ANIMATIONS ── */
        .pf-rise{animation:pf-rise .75s cubic-bezier(.16,1,.3,1) both;}
        .pf-fade{animation:pf-fade .6s ease both;}

        /* ── RESPONSIVE ── */
        @media(max-width:960px){
          .pf-hero{padding:56px 32px 0;}
          .pf-hero-inner{grid-template-columns:1fr;gap:32px;}
          .pf-cta-wrap{align-items:flex-start;flex-direction:row;flex-wrap:wrap;}
          .pf-stats{grid-template-columns:repeat(2,1fr);}
          .pf-stat:nth-child(2){border-right:none;}
          .pf-body{padding:40px 32px 36px;}
          .pf-body-grid{grid-template-columns:1fr 1fr;gap:36px;}
          .pf-badges{grid-template-columns:repeat(2,1fr);}
          .pf-badge:nth-child(2){border-right:none;}
          .pf-bottom{padding:18px 32px;flex-direction:column;align-items:flex-start;gap:12px;}
        }
        @media(max-width:560px){
          .pf-body-grid{grid-template-columns:1fr;}
          .pf-badges{grid-template-columns:repeat(2,1fr);}
          .pf-stats{grid-template-columns:repeat(2,1fr);}
          .pf-hero{padding:40px 20px 0;}
          .pf-body{padding:32px 20px 28px;}
          .pf-bottom{padding:16px 20px;}
        }
        @media(prefers-reduced-motion:reduce){
          .pf-rise,.pf-fade{animation:none!important;opacity:1!important;}
          *{animation:none!important;transition:none!important;}
        }
      `}</style>

      <footer className="pf">
        {/* top gradient bar */}
        <div className="pf-topbar" aria-hidden="true" />

        {/* ── HERO ── */}
        <div className="pf-hero">
          <div className="pf-hero-bg" aria-hidden="true" />
          <div className="pf-hero-grid" aria-hidden="true" />

          <div ref={heroRef} className="pf-hero-inner">
            <div
              className={heroIn ? "pf-rise" : ""}
              style={{ opacity: heroIn ? undefined : 0, animationDelay: "0s" }}
            >
              <div className="pf-eyebrow">
                <span className="pf-eyebrow-dot" aria-hidden="true" />
                <span className="pf-eyebrow-text">Embroidery Studio, {BUSINESS.locationShort}</span>
              </div>
              <h2 className="pf-headline">
                Files Your Machines<br />
                <span className="pf-headline-gold">Can Actually Run</span>
              </h2>
              <p className="pf-sub">
                Embroidery digitizing, vector art, and custom patches. Standard turnaround {SITE_STATS.turnaroundLabel}. Free revisions included.
              </p>
            </div>

            <div
              className={`pf-cta-wrap ${heroIn ? "pf-rise" : ""}`}
              style={{ opacity: heroIn ? undefined : 0, animationDelay: ".1s" }}
            >
              <Link href="/contact-us" className="pf-btn-primary">
                Start Your Order <I n="arrow" size={14} />
              </Link>
              <a href={BUSINESS.phoneHref} className="pf-btn-secondary">
                <I n="phone" size={13} /> {BUSINESS.phone}
              </a>
            </div>
          </div>

          {/* stats */}
          <div ref={stRef} className="pf-stats">
            {stats.map(({ v, suf, label }) => (
              <div key={label} className="pf-stat">
                <div className="pf-stat-val">
                  {Number(v).toLocaleString()}<em>{suf}</em>
                </div>
                <div className="pf-stat-bar" aria-hidden="true" />
                <div className="pf-stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="pf-divider" aria-hidden="true" />

        {/* ── BODY ── */}
        <div className="pf-body">
          <div
            ref={bodyRef}
            className="pf-body-grid"
          >
            {/* brand */}
            <div
              className={bodyIn ? "pf-rise" : ""}
              style={{ opacity: bodyIn ? undefined : 0, animationDelay: "0s" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.png" alt={BUSINESS.name} className="pf-brand-logo" />
              <p className="pf-brand-desc">
                Professional embroidery digitizing, vector art, and custom patches trusted by businesses and brands across the USA.
              </p>
              <nav className="pf-contact-list" aria-label="Contact information">
                <a href={BUSINESS.emailHref} className="pf-contact-item">
                  <span className="pf-contact-icon"><I n="mail" size={14} /></span>
                  {BUSINESS.email}
                </a>
                <a href={BUSINESS.phoneHref} className="pf-contact-item">
                  <span className="pf-contact-icon"><I n="phone" size={14} /></span>
                  {BUSINESS.phone}
                </a>
                <div className="pf-contact-item" style={{ cursor: "default" }}>
                  <span className="pf-contact-icon"><I n="pin" size={14} /></span>
                  {BUSINESS.address}
                </div>
              </nav>
            </div>

            {/* services */}
            <div
              className={bodyIn ? "pf-rise" : ""}
              style={{ opacity: bodyIn ? undefined : 0, animationDelay: ".08s" }}
            >
              <span className="pf-col-title">Services</span>
              <nav aria-label="Service links">
                {FOOTER_SERVICE_LINKS.map((l) => (
                  <FooterLink key={l.label} href={l.href} label={l.label} />
                ))}
              </nav>
            </div>

            {/* company */}
            <div
              className={bodyIn ? "pf-rise" : ""}
              style={{ opacity: bodyIn ? undefined : 0, animationDelay: ".15s" }}
            >
              <span className="pf-col-title">Company</span>
              <nav aria-label="Company links">
                {FOOTER_COMPANY_LINKS.map((l) => (
                  <FooterLink key={l.label} href={l.href} label={l.label} />
                ))}
              </nav>
            </div>

            {/* quote card */}
            <div
              className={bodyIn ? "pf-rise" : ""}
              style={{ opacity: bodyIn ? undefined : 0, animationDelay: ".22s" }}
            >
              <div className="pf-card">
                <span className="pf-card-tag">Get a Quote</span>
                <div className="pf-card-title">Ready to <span>Start?</span></div>
                <p className="pf-card-body">
                  Upload your artwork and we&apos;ll respond within a few hours with
                  transparent pricing and exact turnaround.
                </p>
                <Link href="/contact-us" className="pf-card-btn">
                  Contact Us <I n="arrow" size={12} />
                </Link>
                <div className="pf-card-footer">
                  <I n="lock" size={11} /> Your files stay private &amp; secure
                </div>
              </div>
            </div>
          </div>

          {/* badges strip */}
          <div className="pf-badges" style={{ marginTop: "40px" }}>
            {badges.map(({ icon, text }) => (
              <div key={text} className="pf-badge">
                <I n={icon} size={15} />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── BOTTOM BAR ── */}
        <div className="pf-bottom">
          <span className="pf-bottom-left">
            © {new Date().getFullYear()} {BUSINESS.name} | {BUSINESS.locationShort} | All rights reserved.
          </span>
          <div className="pf-bottom-right">
            <Link href="/contact-us" className="pf-bottom-link">Support</Link>
            <Link href="/privacy-policy" className="pf-bottom-link">Privacy</Link>
            <Link href="/terms" className="pf-bottom-link">Terms</Link>
          </div>
        </div>
      </footer>
    </>
  );
}