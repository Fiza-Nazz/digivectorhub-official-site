"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/* ============================================================================
   CONSTANTS
============================================================================ */

const ARTICLE = {
  title: "How to Become an Embroidery Digitizer",
  subtitle: "A Complete Beginner's Guide (2026)",
  category: "Career Guide",
  readTime: "11 min read",
  date: "June 2026",
  author: "DigiVector Hub Team",
  heroImage: "/blog.png",
};

const TOC = [
  { id: "what-is-digitizing", label: "What Is Embroidery Digitizing?" },
  { id: "why-learn", label: "Why Learn This Skill in 2026" },
  { id: "tools-software", label: "Tools & Software You Need" },
  { id: "core-skills", label: "Core Skills to Master" },
  { id: "step-by-step", label: "Step-by-Step Learning Path" },
  { id: "stitch-types", label: "Understanding Stitch Types" },
  { id: "common-mistakes", label: "Common Beginner Mistakes" },
  { id: "building-portfolio", label: "Building Your Portfolio" },
  { id: "earning", label: "How Digitizers Earn Money" },
  { id: "faq", label: "Frequently Asked Questions" },
];

const LEARNING_STEPS = [
  {
    num: "01",
    title: "Understand Fabric & Thread Behavior",
    body: "Before touching software, learn how different fabrics — cotton, denim, fleece, leather — react to needle tension and stitch density. Digitizing is not just tracing an image; it's predicting how thread will sit on a moving, stretching surface.",
  },
  {
    num: "02",
    title: "Learn Your Digitizing Software",
    body: "Pick one professional tool (Wilcom, Hatch, or Embird are industry standards) and learn it deeply rather than skimming five tools shallowly. Master point placement, underlay settings, and pull compensation first.",
  },
  {
    num: "03",
    title: "Study Stitch Types & When to Use Them",
    body: "Satin, fill, and running stitches each behave differently at different sizes. A logo's small text needs different settings than a large jacket-back design. This single skill separates amateurs from professionals.",
  },
  {
    num: "04",
    title: "Digitize Simple Shapes First",
    body: "Start with single-color, low-detail logos — a basic wordmark or icon. Resist the urge to digitize a photorealistic portrait on day one. Build muscle memory with circles, letters, and simple borders.",
  },
  {
    num: "05",
    title: "Test-Stitch on Real Fabric",
    body: "A design that looks perfect on screen can pucker, gap, or break thread on actual fabric. Run physical test stitches on scrap material before calling any digitized file production-ready.",
  },
  {
    num: "06",
    title: "Take Paid Practice Projects",
    body: "Offer discounted or free digitizing to local businesses, sports teams, or Etsy sellers in exchange for honest feedback and portfolio pieces. Real client constraints teach faster than tutorials.",
  },
];

const STITCH_TYPES = [
  {
    name: "Running Stitch",
    use: "Fine outlines, lettering, light details",
    detail: "A single line of thread that follows a path — fast to stitch, ideal for delicate linework and text under 5mm.",
  },
  {
    name: "Satin Stitch",
    use: "Borders, letters, narrow shapes",
    detail: "Dense, parallel stitches that create a glossy, raised finish. Best for shapes under roughly 10mm wide.",
  },
  {
    name: "Fill Stitch",
    use: "Large solid areas, backgrounds",
    detail: "A tatami-style pattern that covers broad surfaces efficiently while resisting puckering on stretch fabric.",
  },
  {
    name: "Tatami Variation",
    use: "Textured fills, shading effects",
    detail: "Angled or patterned fill variants that simulate texture, shadow, or gradient within a single color block.",
  },
];

const MISTAKES = [
  {
    title: "Ignoring Underlay Stitches",
    body: "Skipping underlay causes fabric to show through and designs to shift during stitching. Always stabilize first.",
  },
  {
    title: "Wrong Stitch Direction",
    body: "Stitching in the same direction as fabric stretch causes distortion. Direction should counter the fabric's natural give.",
  },
  {
    title: "Overcomplicating Small Text",
    body: "Lettering below 4–5mm rarely survives satin stitching cleanly. Simplify fonts before digitizing tiny text.",
  },
  {
    title: "Skipping Test Stitches",
    body: "A file that previews perfectly on-screen can still fail on actual fabric. Always run a physical sample first.",
  },
];

const FAQS = [
  {
    q: "How long does it take to become a professional embroidery digitizer?",
    a: "Most beginners reach a comfortable working speed within 3–6 months of consistent practice, though true mastery of complex designs — gradients, photo-stitch, multi-fabric projects — can take 1–2 years of hands-on client work.",
  },
  {
    q: "Do I need to know how to sew or embroider by hand first?",
    a: "It helps but isn't mandatory. Understanding how thread behaves on fabric — tension, pull, density — matters more than manual embroidery experience. Many digitizers learn entirely through software and test-stitching.",
  },
  {
    q: "What software should an absolute beginner start with?",
    a: "Embird and Hatch are commonly recommended for beginners due to their gentler learning curves, while Wilcom is the industry standard for advanced commercial work once fundamentals are solid.",
  },
  {
    q: "Can embroidery digitizing be a full-time freelance career?",
    a: "Yes. Many digitizers work entirely freelance, serving embroidery shops, apparel brands, and print-on-demand sellers who need digitized files but don't have in-house digitizing capability.",
  },
  {
    q: "What's the biggest difference between vector art and digitizing?",
    a: "Vector art creates scalable line and shape data for printing or cutting. Digitizing converts artwork into an actual stitch-by-stitch instruction file that a physical embroidery machine reads and executes.",
  },
];

/* ============================================================================
   HOOKS
============================================================================ */

function useReveal<T extends HTMLElement = HTMLDivElement>(threshold = 0.15) {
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

function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function onScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setProgress(Math.min(100, Math.max(0, pct)));
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return progress;
}

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string>(ids[0] ?? "");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [ids]);

  return active;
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
      className={`transition-all duration-700 ease-out ${visible ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"} ${className}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}

function SectionEyebrow({ index, label }: { index: string; label: string }) {
  return (
    <div className="section-eyebrow">
      <span className="section-eyebrow-num">{index}</span>
      <span className="section-eyebrow-line" />
      <span className="section-eyebrow-label">{label}</span>
    </div>
  );
}

/* ============================================================================
   COMPONENT
============================================================================ */

export default function BlogPostPage() {
  const scrollProgress = useScrollProgress();
  const activeSection = useActiveSection(TOC.map((t) => t.id));
  const heroReveal = useReveal<HTMLDivElement>(0.05);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    const offset = 100;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  }

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#FCFAF8]">
      {/* ============================ SCROLL PROGRESS BAR ============================ */}
      <div className="scroll-track">
        <div className="scroll-fill" style={{ width: `${scrollProgress}%` }} />
      </div>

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
      <header className="relative z-10 px-6 pb-16 pt-32 md:px-12 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <div
            ref={heroReveal.ref}
            className={`transition-all duration-1000 ease-out ${
              heroReveal.visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            {/* Breadcrumb */}
            <div className="breadcrumb">
              <Link href="/" className="breadcrumb-link">
                Home
              </Link>
              <span className="breadcrumb-sep">/</span>
              <Link href="/blogs" className="breadcrumb-link">
                Blog
              </Link>
              <span className="breadcrumb-sep">/</span>
              <span className="breadcrumb-current">Digitizing Guide</span>
            </div>

            <span className="eyebrow-badge mt-6">
              <span className="eyebrow-dot" />
              {ARTICLE.category}
            </span>

            <h1 className="article-heading mt-6">
              <span className="heading-thin block">{ARTICLE.subtitle}</span>
              <span className="heading-bold block">{ARTICLE.title}</span>
            </h1>

            <div className="meta-row">
              <span className="meta-item">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {ARTICLE.readTime}
              </span>
              <span className="meta-divider" />
              <span className="meta-item">{ARTICLE.date}</span>
              <span className="meta-divider" />
              <span className="meta-item">{ARTICLE.author}</span>
            </div>
          </div>

          {/* Hero Image — solid, no tilt/hover-move, only static frame + glow */}
          <Reveal delayMs={150} className="mt-10">
            <div className="hero-image-frame">
              <div className="hero-image-edge" />
              <div className="hero-image-corner hero-image-corner-tl" />
              <div className="hero-image-corner hero-image-corner-br" />
              <Image
                src={ARTICLE.heroImage}
                alt="Embroidery digitizing workspace showing thread, fabric, and digitizing software"
                width={1400}
                height={760}
                priority
                className="hero-image"
              />
              <div className="hero-image-caption">
                <span className="caption-dot" />
                From sketch to stitch file — the complete digitizing workflow
              </div>
            </div>
          </Reveal>
        </div>
      </header>

      {/* ================================== BODY LAYOUT ================================== */}
      <div className="relative z-10 px-6 pb-28 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 lg:grid-cols-[1fr_260px]">
          {/* ----------------------------- MAIN ARTICLE COLUMN ----------------------------- */}
          <article className="article-body">
            {/* Intro */}
            <Reveal>
              <p className="lead-paragraph">
                Embroidery digitizing turns flat artwork into a language a sewing machine can actually
                execute — a precise sequence of stitch points, densities, and thread paths. It is part
                craft, part engineering, and in 2026 it remains one of the most in-demand freelance skills
                in the apparel and merchandise industry. This guide walks you from absolute zero to your
                first paid digitizing project.
              </p>
            </Reveal>

            {/* Section 1 */}
            <section id="what-is-digitizing" className="article-section">
              <Reveal>
                <SectionEyebrow index="01" label="The Fundamentals" />
                <h2 className="section-heading">What Is Embroidery Digitizing?</h2>
                <p className="body-text">
                  Embroidery digitizing is the process of converting a piece of artwork — a logo, a
                  monogram, a photo — into a digital stitch file that an embroidery machine can read.
                  Unlike printing or vector tracing, digitizing requires you to think in stitches: where
                  the needle enters, in what direction thread travels, how dense each fill needs to be,
                  and in what order each color block stitches out.
                </p>
                <p className="body-text">
                  A digitizer doesn&apos;t just trace shapes — they make hundreds of small engineering
                  decisions that determine whether a finished design lies flat, holds its color blocks
                  cleanly, and survives repeated washing without warping.
                </p>
              </Reveal>
            </section>

            {/* Section 2 */}
            <section id="why-learn" className="article-section">
              <Reveal>
                <SectionEyebrow index="02" label="The Opportunity" />
                <h2 className="section-heading">Why Learn This Skill in 2026</h2>
                <p className="body-text">
                  Demand for digitizing has grown alongside the rise of print-on-demand apparel,
                  small-batch streetwear brands, and custom team merchandise. Most embroidery shops do
                  not digitize in-house — they outsource to freelance specialists. That gap is where
                  beginners build a sustainable income stream, often working remotely for clients across
                  multiple countries.
                </p>
                <ul className="bullet-list">
                  <li>Low equipment cost to start — a computer and digitizing software is enough.</li>
                  <li>Remote-friendly work that scales globally through freelance platforms.</li>
                  <li>Recurring demand from apparel brands, sports teams, and patch makers.</li>
                  <li>A skill that compounds — faster turnaround and cleaner files command higher rates.</li>
                </ul>
              </Reveal>
            </section>

            {/* Section 3 */}
            <section id="tools-software" className="article-section">
              <Reveal>
                <SectionEyebrow index="03" label="Getting Equipped" />
                <h2 className="section-heading">Tools &amp; Software You Need</h2>
                <p className="body-text">
                  You do not need an embroidery machine to start digitizing — you need digitizing
                  software and, eventually, access to a machine or a local shop for test stitches.
                  Industry-standard tools include Wilcom Embroidery Studio, Hatch Digitizer, Embird, and
                  Brother PE-Design. Each reads and writes common stitch formats like DST, PES, EXP, and JEF.
                </p>
                <p className="body-text">
                  Beginners typically start with a free trial or a lower-cost tool like Embird to learn
                  the core logic — underlay, pull compensation, stitch sequencing — before investing in a
                  professional license once they&apos;re taking paid work.
                </p>
              </Reveal>
            </section>

            {/* Section 4 */}
            <section id="core-skills" className="article-section">
              <Reveal>
                <SectionEyebrow index="04" label="Skill Foundations" />
                <h2 className="section-heading">Core Skills to Master</h2>
                <p className="body-text">
                  Strong digitizers are built on four pillars: understanding stitch types, controlling
                  density and underlay, managing pull compensation for fabric stretch, and sequencing
                  colors to minimize thread trims and machine stops. Each of these is a deep skill on its
                  own, refined over dozens of real projects rather than memorized in a single sitting.
                </p>
              </Reveal>
            </section>

            {/* Section 5 — Step by step */}
            <section id="step-by-step" className="article-section">
              <Reveal>
                <SectionEyebrow index="05" label="The Roadmap" />
                <h2 className="section-heading">Step-by-Step Learning Path</h2>
                <p className="body-text">
                  Follow this sequence rather than jumping straight to complex designs. Each step builds
                  the judgment the next one depends on.
                </p>
              </Reveal>

              <div className="steps-grid">
                {LEARNING_STEPS.map((step, i) => (
                  <Reveal key={step.num} delayMs={i * 80}>
                    <div className="step-card">
                      <div className="step-card-edge" />
                      <span className="step-number">{step.num}</span>
                      <h3 className="step-title">{step.title}</h3>
                      <p className="step-body">{step.body}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>

            {/* Section 6 — Stitch types table */}
            <section id="stitch-types" className="article-section">
              <Reveal>
                <SectionEyebrow index="06" label="Technical Reference" />
                <h2 className="section-heading">Understanding Stitch Types</h2>
                <p className="body-text">
                  Every digitized design is built from a combination of these core stitch types. Choosing
                  the right one for each shape is the single highest-leverage decision you&apos;ll make.
                </p>
              </Reveal>

              <Reveal delayMs={100}>
                <div className="stitch-table">
                  {STITCH_TYPES.map((s, i) => (
                    <div key={s.name} className="stitch-row">
                      <div className="stitch-row-index">{String(i + 1).padStart(2, "0")}</div>
                      <div className="stitch-row-content">
                        <div className="stitch-row-header">
                          <span className="stitch-name">{s.name}</span>
                          <span className="stitch-use">{s.use}</span>
                        </div>
                        <p className="stitch-detail">{s.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </section>

            {/* Section 7 — Mistakes */}
            <section id="common-mistakes" className="article-section">
              <Reveal>
                <SectionEyebrow index="07" label="Avoid These" />
                <h2 className="section-heading">Common Beginner Mistakes</h2>
              </Reveal>

              <div className="mistakes-grid">
                {MISTAKES.map((m, i) => (
                  <Reveal key={m.title} delayMs={i * 70}>
                    <div className="mistake-card">
                      <div className="mistake-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <path
                            d="M12 9v4m0 4h.01M10.3 3.9 2.5 17a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      <h3 className="mistake-title">{m.title}</h3>
                      <p className="mistake-body">{m.body}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>

            {/* Section 8 — Portfolio */}
            <section id="building-portfolio" className="article-section">
              <Reveal>
                <SectionEyebrow index="08" label="Getting Hired" />
                <h2 className="section-heading">Building Your Portfolio</h2>
                <p className="body-text">
                  Clients hire based on what they can see, not what you claim to know. Digitize a range of
                  10–15 sample designs across different categories — wordmark logos, sports team crests,
                  monograms, and a few detailed multi-color pieces. Photograph or film the actual stitched
                  result on fabric, not just the on-screen preview; physical proof builds trust faster than
                  any portfolio description.
                </p>
                <p className="body-text">
                  List your portfolio on freelance platforms and embroidery-specific marketplaces, and be
                  transparent about turnaround time and supported file formats — clients filter for this
                  first.
                </p>
              </Reveal>
            </section>

            {/* Section 9 — Earning */}
            <section id="earning" className="article-section">
              <Reveal>
                <SectionEyebrow index="09" label="The Business Side" />
                <h2 className="section-heading">How Digitizers Earn Money</h2>
                <p className="body-text">
                  Most digitizers charge per design rather than by the hour, with pricing scaling by
                  complexity, stitch count, and number of colors. Simple single-color logos sit at the
                  lower end of the range, while large multi-color or photo-stitch designs command
                  significantly more. Many digitizers also offer rush pricing for same-day turnaround and
                  retainer arrangements for embroidery shops with recurring volume.
                </p>
                <p className="body-text">
                  As speed and accuracy improve, digitizers typically shift from per-job freelance work
                  toward standing relationships with a handful of embroidery shops or apparel brands —
                  trading marketplace competition for predictable recurring revenue.
                </p>
              </Reveal>
            </section>

            {/* Section 10 — FAQ */}
            <section id="faq" className="article-section">
              <Reveal>
                <SectionEyebrow index="10" label="Quick Answers" />
                <h2 className="section-heading">Frequently Asked Questions</h2>
              </Reveal>

              <div className="faq-list">
                {FAQS.map((f, i) => (
                  <Reveal key={f.q} delayMs={i * 60}>
                    <FaqItem question={f.q} answer={f.a} />
                  </Reveal>
                ))}
              </div>
            </section>

            {/* Closing CTA */}
            <Reveal>
              <div className="closing-cta">
                <div className="closing-cta-edge" />
                <div className="relative z-10">
                  <h3 className="closing-cta-title">Have a design ready but no time to digitize it?</h3>
                  <p className="closing-cta-body">
                    Our team digitizes logos, patches, and full apparel collections with fast turnaround
                    and clean, production-ready stitch files.
                  </p>
                  <Link href="/contact-us" className="closing-cta-button group">
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      Get a Free Quote
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      >
                        <path
                          d="M5 12h14M13 6l6 6-6 6"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="cta-shine" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </article>

          {/* ----------------------------- SIDEBAR / TOC ----------------------------- */}
          <aside className="sidebar">
            <div className={`toc-shell transition-all duration-700 ease-out ${mounted ? "opacity-100" : "opacity-0"}`}>
              <p className="toc-heading">On This Page</p>
              <nav className="toc-nav">
                {TOC.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`toc-link ${activeSection === item.id ? "toc-link-active" : ""}`}
                  >
                    <span className="toc-link-bar" />
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>
          </aside>
        </div>
      </div>

      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@200;300;400;500;600;700;800;900&display=swap");

        body {
          font-family: "Inter", sans-serif;
        }

        /* ============================ SCROLL PROGRESS ============================ */
        .scroll-track {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 3px;
          background: rgba(196, 30, 58, 0.08);
          z-index: 50;
        }
        .scroll-fill {
          height: 100%;
          background: linear-gradient(90deg, #c41e3a, #c9a24b);
          transition: width 0.1s linear;
        }

        /* ============================ MESH BACKGROUND ============================ */
        .mesh-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(90px);
          opacity: 0.2;
          will-change: transform;
        }
        .mesh-blob-1 {
          width: 560px;
          height: 560px;
          top: -200px;
          right: -140px;
          background: radial-gradient(circle, #c41e3a 0%, transparent 70%);
          animation: drift1 24s ease-in-out infinite;
        }
        .mesh-blob-2 {
          width: 460px;
          height: 460px;
          top: 60%;
          left: -140px;
          background: radial-gradient(circle, #7a1227 0%, transparent 70%);
          animation: drift2 28s ease-in-out infinite;
        }
        .mesh-blob-3 {
          width: 380px;
          height: 380px;
          bottom: -100px;
          right: 10%;
          background: radial-gradient(circle, #c9a24b 0%, transparent 70%);
          opacity: 0.12;
          animation: drift3 32s ease-in-out infinite;
        }
        @keyframes drift1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-40px, 50px) scale(1.1); }
        }
        @keyframes drift2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(50px, -30px) scale(1.08); }
        }
        @keyframes drift3 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-30px, -50px) scale(1.15); }
        }
        .grain-overlay {
          position: absolute;
          inset: 0;
          opacity: 0.025;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }
        .diag-slash {
          position: absolute;
          width: 2px;
          height: 140%;
          top: -20%;
          background: linear-gradient(to bottom, transparent, rgba(196, 30, 58, 0.07), transparent);
          transform: rotate(16deg);
        }
        .diag-slash-1 { left: 12%; }
        .diag-slash-2 { left: 88%; }

        /* ================================ BREADCRUMB ================================ */
        .breadcrumb {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12.5px;
          font-weight: 500;
        }
        .breadcrumb-link {
          color: #9a8a83;
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .breadcrumb-link:hover {
          color: #c41e3a;
        }
        .breadcrumb-sep {
          color: #d8c5bf;
        }
        .breadcrumb-current {
          color: #1a1410;
          font-weight: 700;
        }

        /* ================================ EYEBROW ================================= */
        .eyebrow-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          clip-path: polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%);
          border: 1px solid rgba(196, 30, 58, 0.3);
          background: linear-gradient(135deg, rgba(196, 30, 58, 0.08), rgba(201, 162, 75, 0.06));
          padding: 9px 22px;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #c41e3a;
          box-shadow: 0 2px 12px -4px rgba(196, 30, 58, 0.25);
        }
        .eyebrow-dot {
          width: 6px;
          height: 6px;
          background: #c41e3a;
          animation: pulse-dot 1.8s ease-in-out infinite;
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(196, 30, 58, 0.5); }
          50% { opacity: 0.6; box-shadow: 0 0 0 5px rgba(196, 30, 58, 0); }
        }

        /* ============================== ARTICLE HEADING ============================== */
        .article-heading {
          line-height: 1;
          color: #1a1410;
        }
        .heading-thin {
          font-family: "Inter", sans-serif;
          font-weight: 200;
          letter-spacing: 0.05em;
          font-size: clamp(1.1rem, 2.4vw, 1.5rem);
          color: #4a3d38;
          margin-bottom: 6px;
        }
        .heading-bold {
          font-family: "Anton", sans-serif;
          font-weight: 400;
          letter-spacing: 0.002em;
          line-height: 1.02;
          font-size: clamp(2.2rem, 5.4vw, 3.8rem);
          background: linear-gradient(100deg, #1a1410 30%, #c41e3a 60%, #1a1410 90%);
          background-size: 220% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: shine-text 8s linear infinite;
        }
        @keyframes shine-text {
          to { background-position: 220% center; }
        }

        /* ================================ META ROW ================================= */
        .meta-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 14px;
          margin-top: 22px;
        }
        .meta-item {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 600;
          color: #6b5b56;
        }
        .meta-divider {
          width: 4px;
          height: 4px;
          background: #d8c5bf;
        }

        /* ============================== HERO IMAGE FRAME ============================== */
        .hero-image-frame {
          position: relative;
          border: 1px solid #f0dcd6;
          clip-path: polygon(0 28px, 28px 0, 100% 0, 100% calc(100% - 28px), calc(100% - 28px) 100%, 0 100%);
          box-shadow: 0 40px 80px -30px rgba(26, 20, 16, 0.3);
          overflow: hidden;
        }
        .hero-image-edge {
          position: absolute;
          inset: 0;
          z-index: 2;
          pointer-events: none;
          clip-path: polygon(0 28px, 28px 0, 100% 0, 100% calc(100% - 28px), calc(100% - 28px) 100%, 0 100%);
          background: linear-gradient(135deg, rgba(196, 30, 58, 0.55), transparent 25%, transparent 75%, rgba(201, 162, 75, 0.45));
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          padding: 2px;
          -webkit-mask-composite: xor;
          mask-composite: exclude;
        }
        .hero-image-corner {
          position: absolute;
          width: 26px;
          height: 26px;
          z-index: 3;
          border: 2px solid #c41e3a;
        }
        .hero-image-corner-tl {
          top: 14px;
          left: 14px;
          border-right: none;
          border-bottom: none;
        }
        .hero-image-corner-br {
          bottom: 14px;
          right: 14px;
          border-left: none;
          border-top: none;
        }
        .hero-image {
          display: block;
          width: 100%;
          height: auto;
          aspect-ratio: 16 / 8.6;
          object-fit: cover;
        }
        .hero-image-caption {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 3;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 16px 22px;
          font-size: 12.5px;
          font-weight: 600;
          color: white;
          background: linear-gradient(to top, rgba(26, 20, 16, 0.78), transparent);
        }
        .caption-dot {
          width: 6px;
          height: 6px;
          background: #c9a24b;
          flex-shrink: 0;
        }

        /* ============================== ARTICLE BODY ============================== */
        .lead-paragraph {
          font-size: 18px;
          font-weight: 400;
          line-height: 1.7;
          color: #3a2e29;
          padding-bottom: 32px;
          border-bottom: 1.5px solid #f0dcd6;
        }
        .article-section {
          padding: 44px 0;
          border-bottom: 1px solid #f3e4df;
        }
        .article-section:last-of-type {
          border-bottom: none;
        }
        .section-eyebrow {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 14px;
        }
        .section-eyebrow-num {
          font-family: "Anton", sans-serif;
          font-size: 13px;
          color: #c41e3a;
          letter-spacing: 0.05em;
        }
        .section-eyebrow-line {
          width: 28px;
          height: 1.5px;
          background: #c41e3a;
        }
        .section-eyebrow-label {
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #9a8a83;
        }
        .section-heading {
          font-family: "Anton", sans-serif;
          font-weight: 400;
          font-size: clamp(1.5rem, 3vw, 2.1rem);
          letter-spacing: 0.002em;
          color: #1a1410;
          margin-bottom: 18px;
          line-height: 1.15;
        }
        .body-text {
          font-size: 15.5px;
          font-weight: 400;
          line-height: 1.8;
          color: #5a4c47;
          margin-bottom: 16px;
        }
        .bullet-list {
          margin-top: 8px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .bullet-list li {
          position: relative;
          padding-left: 24px;
          font-size: 15px;
          font-weight: 400;
          line-height: 1.6;
          color: #5a4c47;
        }
        .bullet-list li::before {
          content: "";
          position: absolute;
          left: 0;
          top: 8px;
          width: 9px;
          height: 9px;
          background: #c41e3a;
          clip-path: polygon(0 0, 100% 0, 100% 70%, 70% 100%, 0 100%);
        }

        /* ================================ STEP CARDS ================================ */
        .steps-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 18px;
          margin-top: 26px;
        }
        .step-card {
          position: relative;
          border: 1px solid #f0dcd6;
          background: linear-gradient(155deg, #ffffff 0%, #fff7f4 100%);
          padding: 26px;
          clip-path: polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 18px 100%, 0 calc(100% - 18px));
        }
        .step-card-edge {
          position: absolute;
          top: 0;
          right: 0;
          width: 18px;
          height: 18px;
          background: linear-gradient(135deg, transparent 50%, rgba(196, 30, 58, 0.18) 50%);
        }
        .step-number {
          display: block;
          font-family: "Anton", sans-serif;
          font-size: 30px;
          color: #f0d4d4;
          -webkit-text-stroke: 1px #c41e3a;
          margin-bottom: 12px;
        }
        .step-title {
          font-size: 16.5px;
          font-weight: 800;
          color: #1a1410;
          letter-spacing: -0.01em;
          margin-bottom: 10px;
          line-height: 1.3;
        }
        .step-body {
          font-size: 13.5px;
          font-weight: 400;
          line-height: 1.65;
          color: #7a6962;
        }

        /* ================================ STITCH TABLE ================================ */
        .stitch-table {
          margin-top: 24px;
          border: 1px solid #f0dcd6;
          clip-path: polygon(0 16px, 16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%);
        }
        .stitch-row {
          display: flex;
          gap: 20px;
          padding: 22px 24px;
          border-bottom: 1px solid #f3e4df;
          background: rgba(255, 255, 255, 0.6);
        }
        .stitch-row:last-child {
          border-bottom: none;
        }
        .stitch-row:nth-child(even) {
          background: rgba(255, 247, 244, 0.5);
        }
        .stitch-row-index {
          font-family: "Anton", sans-serif;
          font-size: 22px;
          color: #c41e3a;
          flex-shrink: 0;
          width: 36px;
        }
        .stitch-row-content {
          flex: 1;
        }
        .stitch-row-header {
          display: flex;
          flex-wrap: wrap;
          align-items: baseline;
          gap: 10px;
          margin-bottom: 6px;
        }
        .stitch-name {
          font-size: 16px;
          font-weight: 800;
          color: #1a1410;
        }
        .stitch-use {
          font-size: 11.5px;
          font-weight: 600;
          letter-spacing: 0.03em;
          color: #c41e3a;
          text-transform: uppercase;
        }
        .stitch-detail {
          font-size: 14px;
          font-weight: 300;
          line-height: 1.6;
          color: #7a6962;
        }

        /* ================================ MISTAKES GRID ================================ */
        .mistakes-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 16px;
          margin-top: 24px;
        }
        .mistake-card {
          position: relative;
          border: 1px solid #f0dcd6;
          background: rgba(255, 255, 255, 0.6);
          padding: 22px;
          clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px));
        }
        .mistake-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          color: #c41e3a;
          background: rgba(196, 30, 58, 0.08);
          clip-path: polygon(5px 0, 100% 0, 100% calc(100% - 5px), calc(100% - 5px) 100%, 0 100%, 0 5px);
          margin-bottom: 12px;
        }
        .mistake-title {
          font-size: 14.5px;
          font-weight: 800;
          color: #1a1410;
          margin-bottom: 6px;
        }
        .mistake-body {
          font-size: 13px;
          font-weight: 300;
          line-height: 1.6;
          color: #7a6962;
        }

        /* ================================== FAQ ==================================== */
        .faq-list {
          margin-top: 22px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .faq-item {
          border: 1px solid #f0dcd6;
          background: rgba(255, 255, 255, 0.6);
          clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
          overflow: hidden;
        }
        .faq-question {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 18px 22px;
          background: none;
          border: none;
          cursor: pointer;
          text-align: left;
        }
        .faq-question-text {
          font-size: 14.5px;
          font-weight: 700;
          color: #1a1410;
        }
        .faq-icon {
          flex-shrink: 0;
          width: 22px;
          height: 22px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #c41e3a;
          background: rgba(196, 30, 58, 0.08);
          transition: transform 0.3s ease;
        }
        .faq-icon-open {
          transform: rotate(45deg);
        }
        .faq-answer {
          overflow: hidden;
          transition: max-height 0.35s ease, opacity 0.3s ease;
        }
        .faq-answer-body {
          padding: 0 22px 20px;
          font-size: 13.5px;
          font-weight: 300;
          line-height: 1.7;
          color: #7a6962;
        }

        /* ============================== CLOSING CTA ============================== */
        .closing-cta {
          position: relative;
          margin-top: 50px;
          padding: 40px 36px;
          background: linear-gradient(135deg, #1a1410 0%, #2a1c18 100%);
          clip-path: polygon(0 24px, 24px 0, 100% 0, 100% calc(100% - 24px), calc(100% - 24px) 100%, 0 100%);
          overflow: hidden;
        }
        .closing-cta-edge {
          position: absolute;
          inset: 0;
          pointer-events: none;
          clip-path: polygon(0 24px, 24px 0, 100% 0, 100% calc(100% - 24px), calc(100% - 24px) 100%, 0 100%);
          background: linear-gradient(135deg, rgba(196, 30, 58, 0.6), transparent 40%, transparent 60%, rgba(201, 162, 75, 0.5));
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          padding: 1.5px;
          -webkit-mask-composite: xor;
          mask-composite: exclude;
        }
        .closing-cta-title {
          font-family: "Anton", sans-serif;
          font-weight: 400;
          font-size: clamp(1.3rem, 2.6vw, 1.7rem);
          color: white;
          margin-bottom: 10px;
          line-height: 1.2;
        }
        .closing-cta-body {
          font-size: 14px;
          font-weight: 300;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.7);
          margin-bottom: 24px;
          max-width: 520px;
        }
        .closing-cta-button {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          clip-path: polygon(14px 0, 100% 0, calc(100% - 14px) 100%, 0 100%);
          background: linear-gradient(135deg, #c41e3a 0%, #a01830 100%);
          padding: 15px 32px;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: white;
          text-decoration: none;
          box-shadow: 0 14px 30px -12px rgba(196, 30, 58, 0.55);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .closing-cta-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 20px 38px -12px rgba(196, 30, 58, 0.65);
        }
        .cta-shine {
          position: absolute;
          top: 0;
          left: -120%;
          width: 60%;
          height: 100%;
          background: linear-gradient(120deg, transparent, rgba(255, 255, 255, 0.35), transparent);
          transform: skewX(-20deg);
          transition: left 0.7s ease;
        }
        .closing-cta-button:hover .cta-shine {
          left: 130%;
        }

        /* ================================= SIDEBAR ================================== */
        .sidebar {
          position: relative;
        }
        .toc-shell {
          position: sticky;
          top: 110px;
          border: 1px solid #f0dcd6;
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(16px);
          padding: 24px 20px;
          clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px));
        }
        .toc-heading {
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #c41e3a;
          margin-bottom: 16px;
        }
        .toc-nav {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .toc-link {
          position: relative;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 9px 4px;
          font-size: 12.5px;
          font-weight: 500;
          line-height: 1.4;
          text-align: left;
          color: #9a8a83;
          background: none;
          border: none;
          cursor: pointer;
          transition: color 0.2s ease;
        }
        .toc-link:hover {
          color: #1a1410;
        }
        .toc-link-bar {
          width: 3px;
          height: 14px;
          background: transparent;
          flex-shrink: 0;
          transition: background 0.2s ease;
        }
        .toc-link-active {
          color: #c41e3a;
          font-weight: 700;
        }
        .toc-link-active .toc-link-bar {
          background: #c41e3a;
        }

        @media (max-width: 1023px) {
          .sidebar {
            display: none;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .mesh-blob,
          .eyebrow-dot,
          .heading-bold,
          .scroll-fill {
            animation: none !important;
          }
          .closing-cta-button,
          .faq-icon {
            transition: none !important;
          }
        }
      `}</style>
    </main>
  );
}

/* ============================================================================
   FAQ ITEM (collapsible)
============================================================================ */

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const [maxHeight, setMaxHeight] = useState("0px");

  useEffect(() => {
    if (!innerRef.current) return;
    setMaxHeight(open ? `${innerRef.current.scrollHeight}px` : "0px");
  }, [open]);

  return (
    <div className="faq-item">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="faq-question"
        aria-expanded={open}
      >
        <span className="faq-question-text">{question}</span>
        <span className={`faq-icon ${open ? "faq-icon-open" : ""}`}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </span>
      </button>
      <div className="faq-answer" style={{ maxHeight, opacity: open ? 1 : 0 }}>
        <div ref={innerRef} className="faq-answer-body">
          {answer}
        </div>
      </div>
    </div>
  );
}