"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SITE_STATS } from "@/lib/site-data";
import { submitContactForm } from "@/lib/submit-contact";
import { VECTOR_FAQS } from "@/lib/faqs";
import FaqSection from "@/components/FaqSection";

/* ============================================================================
   CONSTANTS
============================================================================ */

const ART_IMAGES = [
  { id: 1, src: "/art1.png", alt: "Vector art conversion sample 1" },
  { id: 4, src: "/art4.png", alt: "Vector art conversion sample 4" },
  { id: 5, src: "/art5.png", alt: "Vector art conversion sample 5" },
  { id: 6, src: "/art6.png", alt: "Vector art conversion sample 6" },
  { id: 7, src: "/art7.png", alt: "Vector art conversion sample 7" },
  { id: 101, src: "/image1.png", alt: "J&J Pipe Works logo — vector art" },
  { id: 102, src: "/image2.png", alt: "Roof Care of Windsor — vector art" },
  { id: 103, src: "/image3.png", alt: "250 Years of the USA — vector artwork" },
] as const;

const SUBJECT_OPTIONS = [
  { value: "Logo Vectorizing", label: "Logo Vectorizing" },
  { value: "Print & Signage", label: "Print & Signage Art" },
  { value: "Apparel Vectors", label: "Apparel / Screen Print" },
  { value: "Laser Cut Files", label: "Laser Cut / Engraving" },
  { value: "General", label: "General Inquiry" },
];

const FORMAT_OPTIONS = ["AI", "EPS", "SVG", "PDF", "CDR", "DXF", "Not sure"];

const DELIVERY_FORMATS = ["AI", "EPS", "SVG", "PDF", "CDR", "DXF"];

const BUDGET_OPTIONS = [
  { value: "under-50", label: "Under $50" },
  { value: "50-200", label: "$50 – $200" },
  { value: "200-1000", label: "$200 – $1,000" },
  { value: "1000-plus", label: "$1,000+" },
];

const TIMELINE_OPTIONS = [
  { value: "rush", label: "Rush (Same Day)" },
  { value: "standard", label: "Standard (24h)" },
  { value: "flexible", label: "Flexible" },
];

const MESSAGE_LIMIT = 600;

/* ============================================================================
   TYPES
============================================================================ */

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  budget: string;
  timeline: string;
  formats: string[];
  message: string;
  fileName: string | null;
  contactPref: "email" | "phone";
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_FORM: FormState = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  subject: "",
  budget: "",
  timeline: "",
  formats: [],
  message: "",
  fileName: null,
  contactPref: "email",
};

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.fullName.trim()) errors.fullName = "Name is required.";
  else if (form.fullName.trim().length < 2) errors.fullName = "Name looks too short.";

  if (!form.email.trim()) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = "Enter a valid email.";

  if (form.phone && !/^[\d\s()+\-.]{7,20}$/.test(form.phone)) errors.phone = "Enter a valid phone number.";

  if (!form.subject) errors.subject = "Choose a topic.";

  if (!form.message.trim()) errors.message = "Tell us about your project.";
  else if (form.message.trim().length < 12) errors.message = "Add a few more details.";
  else if (form.message.length > MESSAGE_LIMIT) errors.message = "Message is too long.";

  return errors;
}

/* ============================================================================
   HOOKS
============================================================================ */

function useReveal<T extends HTMLElement = HTMLDivElement>(threshold = 0.12) {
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

function useParallax(strength = 0.15) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    function onScroll() {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      const elCenter = rect.top + rect.height / 2;
      const distance = elCenter - viewportCenter;
      setOffset(distance * strength * -1);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [strength]);

  return { ref, offset };
}

function useCountUp(target: number, durationMs: number, start: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf: number;
    const startTime = performance.now();
    function tick(now: number) {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, durationMs]);
  return value;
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

/* ============================================================================
   3D HORIZONTAL SCROLLING MARQUEE
============================================================================ */

function ScrollingMarquee({
  images,
  direction = "left",
}: {
  images: readonly { src: string; alt: string; id: number }[];
  direction?: "left" | "right";
}) {
  const doubled = [...images, ...images];
  return (
    <div className="marquee-viewport">
      <div className={`marquee-track ${direction === "right" ? "marquee-track-reverse" : ""}`}>
        {doubled.map((img, i) => (
          <div key={`${img.id}-${i}`} className="marquee-card">
            <div className="marquee-card-inner">
              <Image src={img.src} alt={img.alt} width={420} height={420} className="marquee-image" />
              <span className="marquee-card-index">{String(img.id).padStart(2, "0")}</span>
              <div className="marquee-card-sheen" />
            </div>
          </div>
        ))}
      </div>
      <div className="marquee-fade marquee-fade-left" />
      <div className="marquee-fade marquee-fade-right" />
    </div>
  );
}

/* ============================================================================
   MAIN COMPONENT
============================================================================ */

export default function VectorArtPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const marqueeReveal = useReveal<HTMLDivElement>(0.05);
  const formatsReveal = useReveal<HTMLDivElement>(0.05);
  const formReveal = useReveal<HTMLDivElement>(0.05);

  const heroParallaxA = useParallax(0.06);
  const heroParallaxB = useParallax(-0.04);
  const heroParallaxC = useParallax(0.09);

  const projectsStat = useCountUp(SITE_STATS.designsDelivered, 1500, mounted);
  const formatsStat = useCountUp(SITE_STATS.vectorFormats, 800, mounted);
  const turnaroundStat = useCountUp(SITE_STATS.turnaroundHours, 1200, mounted);

  /* ---------------------------- form state ---------------------------- */
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);

  function handleChange(field: keyof FormState) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };
  }

  function handleBlur(field: keyof FormState) {
    return () => {
      setFocusedField(null);
      setTouched((prev) => ({ ...prev, [field]: true }));
      setErrors(validate({ ...form }));
    };
  }

  function toggleFormat(value: string) {
    setForm((prev) => {
      const exists = prev.formats.includes(value);
      return {
        ...prev,
        formats: exists ? prev.formats.filter((f) => f !== value) : [...prev.formats, value],
      };
    });
  }

  function handleFileSelect(file: File | null | undefined) {
    if (!file) return;
    setSelectedFile(file);
    setForm((prev) => ({ ...prev, fileName: file.name }));
  }

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    handleFileSelect(file);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    setTouched({ fullName: true, email: true, phone: true, subject: true, message: true });
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError(null);

    try {
      await submitContactForm({
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        company: form.company,
        subject: form.subject,
        budget: form.budget,
        timeline: form.timeline,
        formats: form.formats.join(", "),
        message: form.message,
        contactPref: form.contactPref,
        fileName: form.fileName ?? undefined,
        file: selectedFile,
        formSource: "Vector Art Quote Form",
      });

      setSubmitted(true);
      setForm(INITIAL_FORM);
      setSelectedFile(null);
      setTouched({});
      setErrors({});
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Failed to send message.");
    } finally {
      setSubmitting(false);
    }
  }

  const messageCount = form.message.length;
  const messageNearLimit = messageCount > MESSAGE_LIMIT * 0.85;
  const messageOverLimit = messageCount > MESSAGE_LIMIT;

  function fieldStateClass(name: keyof FormState) {
    const hasError = touched[name] && errors[name];
    const isFocused = focusedField === name;
    if (hasError) return "field-error";
    if (isFocused) return "field-focused";
    return "field-default";
  }

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#FCFAF8]">
      {/* ============================ AMBIENT BACKGROUND ============================ */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="mesh-blob mesh-blob-1" />
        <div className="mesh-blob mesh-blob-2" />
        <div className="mesh-blob mesh-blob-3" />
        <div className="grain-overlay" />
        <svg className="absolute inset-0 h-full w-full opacity-[0.025]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-bg" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M48 0H0V48" fill="none" stroke="#1A1410" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-bg)" />
        </svg>
        <div className="diag-slash diag-slash-1" />
        <div className="diag-slash diag-slash-2" />
      </div>

      {/* ============================== SECTION 01 — SPLIT HERO ================================ */}
      <header className="relative z-10 px-6 pb-20 pt-32 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left: text */}
          <div
            className={`transition-all duration-1000 ease-out ${
              mounted ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"
            }`}
          >
            <span className="eyebrow-badge">
              <span className="eyebrow-dot" />
              Vector Art Conversion
            </span>

            <h1 className="hero-heading mt-6">
              <span className="heading-bold block">PIXELS INTO</span>
              <span className="heading-thin block">PERFECT PATHS</span>
            </h1>

            <p className="mt-6 max-w-md text-[15px] font-light leading-relaxed text-[#7A6962]">
              Hand-traced, infinitely scalable vector artwork from any logo, sketch, or low-resolution
              image — built for print, signage, and production at any size.
            </p>

            <div
              className={`mt-9 flex flex-wrap items-center gap-4 transition-all duration-700 ease-out delay-300 ${
                mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            >
              <a href="/contact-us" className="cta-button group">
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Start Your Project
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="cta-shine" />
              </a>
              <a href="/vector-art#gallery" className="cta-secondary">
                See Examples
              </a>
            </div>

            {/* Inline stat row */}
            <div className="mt-12 flex flex-wrap gap-10">
              <div>
                <p className="inline-stat-number">{projectsStat.toLocaleString()}+</p>
                <p className="inline-stat-label">Vectors Created</p>
              </div>
              <div>
                <p className="inline-stat-number">{formatsStat}</p>
                <p className="inline-stat-label">File Formats</p>
              </div>
              <div>
                <p className="inline-stat-number">{turnaroundStat}h</p>
                <p className="inline-stat-label">Avg. Turnaround</p>
              </div>
            </div>
          </div>

          {/* Right: layered 3D floating image stack */}
          <div
            className={`relative transition-all duration-1000 ease-out delay-200 ${
              mounted ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
            }`}
          >
            <div className="hero-stack">
              <div ref={heroParallaxC.ref} className="hero-stack-layer hero-stack-back" style={{ transform: `translateY(${heroParallaxC.offset}px)` }}>
                <Image src={ART_IMAGES[2].src} alt={ART_IMAGES[2].alt} width={420} height={420} className="hero-stack-image" />
              </div>
              <div ref={heroParallaxB.ref} className="hero-stack-layer hero-stack-mid" style={{ transform: `translateY(${heroParallaxB.offset}px)` }}>
                <Image src={ART_IMAGES[1].src} alt={ART_IMAGES[1].alt} width={420} height={420} className="hero-stack-image" />
              </div>
              <div ref={heroParallaxA.ref} className="hero-stack-layer hero-stack-front" style={{ transform: `translateY(${heroParallaxA.offset}px)` }}>
                <Image src={ART_IMAGES[0].src} alt={ART_IMAGES[0].alt} width={420} height={420} className="hero-stack-image" priority />
                <span className="hero-stack-tag">Hand-Traced</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ========================== SECTION 02 — 3D SCROLL MARQUEE ===================== */}
      <section id="gallery" className="relative z-10 py-16">
        <div className="mx-auto max-w-4xl px-6 text-center md:px-12 lg:px-20">
          <div
            ref={marqueeReveal.ref}
            className={`transition-all duration-1000 ease-out ${
              marqueeReveal.visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="section-eyebrow justify-center">
              <span className="ornament-line" />
              <span className="section-eyebrow-label">A Glimpse of Our Work</span>
              <span className="ornament-line" />
            </div>
          </div>

          <Reveal delayMs={150} className="mt-2">
            <div className="marquee-perspective-stage">
              <ScrollingMarquee images={ART_IMAGES} direction="left" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ========================== SECTION 03 — VECTOR ART FORMATS ===================== */}
      <section className="relative z-10 px-6 py-16 md:px-12 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <div
            ref={formatsReveal.ref}
            className={`format-banner transition-all duration-1000 ease-out ${
              formatsReveal.visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="format-banner-edge" />
            <div className="relative z-10">
              <p className="format-banner-label">Vector Art Formats</p>
              <div className="format-chip-row">
                {DELIVERY_FORMATS.map((f) => (
                  <span key={f} className="format-chip-static">
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqSection items={VECTOR_FAQS} sectionNum="04" />

      {/* ============================ SECTION 05 — QUOTE FORM ============================ */}
      <section className="relative z-10 px-6 pb-28 pt-12 md:px-12 lg:px-20">
        <div className="mx-auto max-w-3xl">
          <div
            ref={formReveal.ref}
            className={`mx-auto max-w-xl text-center transition-all duration-1000 ease-out ${
              formReveal.visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="section-eyebrow justify-center">
              <span className="ornament-line" />
              <span className="section-eyebrow-label">Get Started</span>
              <span className="ornament-line" />
            </div>
            <h2 className="section-heading mt-4">Request Your Free Quote</h2>
            <p className="mt-4 text-[14.5px] font-light leading-relaxed text-[#7A6962]">
              Send your artwork details below and we&apos;ll reply with pricing and turnaround — usually
              within the hour.
            </p>
          </div>

          <Reveal delayMs={150} className="mt-12">
            <div className="form-shell">
              <div className="form-shell-edge" />
              <div className="relative z-10 p-7 md:p-10">
                {submitted ? (
                  <div className="flex flex-col items-center py-14 text-center">
                    <div className="success-mark">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <h3 className="mt-7 font-display text-[26px] font-black tracking-tight text-[#1A1410]">
                      REQUEST SENT
                    </h3>
                    <p className="mt-3 max-w-xs text-[14px] font-light leading-relaxed text-[#7A6962]">
                      Thanks for reaching out. Our team will get back to you shortly with a quote.
                    </p>
                    <button onClick={() => setSubmitted(false)} className="reset-link mt-7">
                      Send another request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    {/* Name / Company */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="field-label">
                          Full Name <span className="req-mark">*</span>
                        </label>
                        <input
                          id="name"
                          required
                          value={form.fullName}
                          onChange={handleChange("fullName")}
                          onFocus={() => setFocusedField("fullName")}
                          onBlur={handleBlur("fullName")}
                          className={`field-input ${fieldStateClass("fullName")}`}
                          placeholder="Your full name"
                        />
                        {touched.fullName && errors.fullName && <p className="field-error-text">{errors.fullName}</p>}
                      </div>
                      <div>
                        <label htmlFor="company" className="field-label">
                          Company <span className="opt-mark">(optional)</span>
                        </label>
                        <input
                          id="company"
                          value={form.company}
                          onChange={handleChange("company")}
                          onFocus={() => setFocusedField("company")}
                          onBlur={handleBlur("company")}
                          className={`field-input ${fieldStateClass("company")}`}
                          placeholder="Studio / Brand name"
                        />
                      </div>
                    </div>

                    {/* Email / Phone */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="email" className="field-label">
                          Email <span className="req-mark">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={handleChange("email")}
                          onFocus={() => setFocusedField("email")}
                          onBlur={handleBlur("email")}
                          className={`field-input ${fieldStateClass("email")}`}
                          placeholder="name@company.com"
                        />
                        {touched.email && errors.email && <p className="field-error-text">{errors.email}</p>}
                      </div>
                      <div>
                        <label htmlFor="phone" className="field-label">
                          Phone <span className="opt-mark">(optional)</span>
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          value={form.phone}
                          onChange={handleChange("phone")}
                          onFocus={() => setFocusedField("phone")}
                          onBlur={handleBlur("phone")}
                          className={`field-input ${fieldStateClass("phone")}`}
                          placeholder="(510) 836-6100"
                        />
                        {touched.phone && errors.phone && <p className="field-error-text">{errors.phone}</p>}
                      </div>
                    </div>

                    {/* Preferred contact method */}
                    <div>
                      <label className="field-label">Preferred Contact Method</label>
                      <div className="pref-toggle">
                        <button
                          type="button"
                          onClick={() => setForm((p) => ({ ...p, contactPref: "email" }))}
                          className={`pref-option ${form.contactPref === "email" ? "pref-active" : ""}`}
                        >
                          Email
                        </button>
                        <button
                          type="button"
                          onClick={() => setForm((p) => ({ ...p, contactPref: "phone" }))}
                          className={`pref-option ${form.contactPref === "phone" ? "pref-active" : ""}`}
                        >
                          Phone
                        </button>
                      </div>
                    </div>

                    {/* Subject */}
                    <div>
                      <label htmlFor="subject" className="field-label">
                        Project Type <span className="req-mark">*</span>
                      </label>
                      <select
                        id="subject"
                        required
                        value={form.subject}
                        onChange={handleChange("subject")}
                        onFocus={() => setFocusedField("subject")}
                        onBlur={handleBlur("subject")}
                        className={`field-input field-select ${fieldStateClass("subject")}`}
                      >
                        <option value="" disabled>
                          Select a project type
                        </option>
                        {SUBJECT_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      {touched.subject && errors.subject && <p className="field-error-text">{errors.subject}</p>}
                    </div>

                    {/* Budget / Timeline */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="budget" className="field-label">
                          Budget Range <span className="opt-mark">(optional)</span>
                        </label>
                        <select
                          id="budget"
                          value={form.budget}
                          onChange={handleChange("budget")}
                          onFocus={() => setFocusedField("budget")}
                          onBlur={handleBlur("budget")}
                          className={`field-input field-select ${fieldStateClass("budget")}`}
                        >
                          <option value="">Not specified</option>
                          {BUDGET_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="timeline" className="field-label">
                          Timeline <span className="opt-mark">(optional)</span>
                        </label>
                        <select
                          id="timeline"
                          value={form.timeline}
                          onChange={handleChange("timeline")}
                          onFocus={() => setFocusedField("timeline")}
                          onBlur={handleBlur("timeline")}
                          className={`field-input field-select ${fieldStateClass("timeline")}`}
                        >
                          <option value="">Not specified</option>
                          {TIMELINE_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Output format chips */}
                    <div>
                      <label className="field-label">
                        Output Format <span className="opt-mark">(select any)</span>
                      </label>
                      <div className="chip-row">
                        {FORMAT_OPTIONS.map((fmt) => {
                          const active = form.formats.includes(fmt);
                          return (
                            <button
                              key={fmt}
                              type="button"
                              onClick={() => toggleFormat(fmt)}
                              className={`format-chip ${active ? "format-chip-active" : ""}`}
                            >
                              {fmt}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* File upload dropzone */}
                    <div>
                      <label className="field-label">
                        Reference Artwork <span className="opt-mark">(optional)</span>
                      </label>
                      <div
                        onDragOver={(e) => {
                          e.preventDefault();
                          setDragActive(true);
                        }}
                        onDragLeave={() => setDragActive(false)}
                        onDrop={handleDrop}
                        className={`dropzone ${dragActive ? "dropzone-active" : ""}`}
                      >
                        <input
                          id="file-upload"
                          type="file"
                          className="sr-only"
                          onChange={(e) => handleFileSelect(e.target.files?.[0])}
                          accept="image/*,.pdf,.ai,.eps,.cdr"
                        />
                        <label htmlFor="file-upload" className="dropzone-label">
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="dropzone-icon">
                            <path
                              d="M12 16V4m0 0L7 9m5-5 5 5M5 20h14"
                              stroke="currentColor"
                              strokeWidth="1.7"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <span className="dropzone-text">
                            {form.fileName ? (
                              <span className="dropzone-filename">{form.fileName}</span>
                            ) : (
                              <>
                                <span className="font-semibold">Drop a file</span> or click to browse
                              </>
                            )}
                          </span>
                        </label>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <div className="flex items-center justify-between">
                        <label htmlFor="message" className="field-label">
                          Project Details <span className="req-mark">*</span>
                        </label>
                        <span
                          className={`char-counter ${messageOverLimit ? "char-counter-error" : messageNearLimit ? "char-counter-warn" : ""}`}
                        >
                          {messageCount}/{MESSAGE_LIMIT}
                        </span>
                      </div>
                      <textarea
                        id="message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={handleChange("message")}
                        onFocus={() => setFocusedField("message")}
                        onBlur={handleBlur("message")}
                        maxLength={MESSAGE_LIMIT + 40}
                        className={`field-input resize-y ${fieldStateClass("message")}`}
                        placeholder="Tell us about your artwork — source quality, intended use, color count, deadline..."
                      />
                      {touched.message && errors.message && <p className="field-error-text">{errors.message}</p>}
                    </div>

                    {submitError && (
                      <p className="field-error-text" role="alert">{submitError}</p>
                    )}

                    <button type="submit" disabled={submitting} className="submit-button group">
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        {submitting ? (
                          <>
                            <span className="spinner" />
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Request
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
                          </>
                        )}
                      </span>
                      <span className="cta-shine" />
                    </button>

                    <p className="form-footnote">
                      By submitting, you agree to be contacted about your inquiry. We never share your details.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <style>{`
        .font-display {
          font-family: var(--font-heading);
        }
        body {
          font-family: var(--font-body);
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
          width: 540px;
          height: 540px;
          top: -180px;
          left: -120px;
          background: radial-gradient(circle, #c41e3a 0%, transparent 70%);
          animation: drift1 24s ease-in-out infinite;
        }
        .mesh-blob-2 {
          width: 460px;
          height: 460px;
          top: 55%;
          right: -140px;
          background: radial-gradient(circle, #7a1227 0%, transparent 70%);
          animation: drift2 28s ease-in-out infinite;
        }
        .mesh-blob-3 {
          width: 380px;
          height: 380px;
          bottom: -100px;
          left: 20%;
          background: radial-gradient(circle, #c9a24b 0%, transparent 70%);
          opacity: 0.12;
          animation: drift3 32s ease-in-out infinite;
        }
        @keyframes drift1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(40px, 50px) scale(1.1); }
        }
        @keyframes drift2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-50px, -30px) scale(1.08); }
        }
        @keyframes drift3 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -50px) scale(1.15); }
        }
        .grain-overlay {
          position: absolute;
          inset: 0;
          opacity: 0.02;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }
        .diag-slash {
          position: absolute;
          width: 2px;
          height: 140%;
          top: -20%;
          background: linear-gradient(to bottom, transparent, rgba(196, 30, 58, 0.06), transparent);
          transform: rotate(-14deg);
        }
        .diag-slash-1 { left: 22%; }
        .diag-slash-2 { left: 78%; }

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

        /* ================================== HERO =================================== */
        .hero-heading {
          line-height: 0.95;
          color: #1a1410;
        }
        .heading-bold {
          font-family: var(--font-heading);
          font-weight: 400;
          letter-spacing: 0.002em;
          font-size: clamp(2.4rem, 5.6vw, 4rem);
          color: #1a1410;
        }
        .heading-thin {
          font-family: var(--font-heading);
          font-weight: 400;
          letter-spacing: 0.002em;
          font-size: clamp(2.4rem, 5.6vw, 4rem);
          background: linear-gradient(100deg, #c41e3a 10%, #7a1227 55%, #c41e3a 90%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: shine-text 7s linear infinite;
        }
        @keyframes shine-text {
          to { background-position: 200% center; }
        }

        /* ================================ BUTTONS ================================== */
        .cta-button {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          clip-path: polygon(14px 0, 100% 0, calc(100% - 14px) 100%, 0 100%);
          background: linear-gradient(135deg, #c41e3a 0%, #a01830 100%);
          padding: 16px 32px;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: white;
          text-decoration: none;
          box-shadow: 0 14px 30px -12px rgba(196, 30, 58, 0.55);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .cta-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 20px 38px -12px rgba(196, 30, 58, 0.65);
        }
        .cta-secondary {
          display: inline-flex;
          align-items: center;
          padding: 16px 4px;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: #1a1410;
          border-bottom: 2px solid #1a1410;
          text-decoration: none;
          transition: color 0.25s ease, border-color 0.25s ease;
        }
        .cta-secondary:hover {
          color: #c41e3a;
          border-color: #c41e3a;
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
        .cta-button:hover .cta-shine,
        .submit-button:hover .cta-shine {
          left: 130%;
        }

        /* ============================== INLINE STATS ================================ */
        .inline-stat-number {
          font-family: var(--font-heading);
          font-size: 26px;
          color: #1a1410;
        }
        .inline-stat-label {
          margin-top: 2px;
          font-size: 10.5px;
          font-weight: 300;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-warm-muted);
        }

        /* ============================ HERO IMAGE STACK =============================== */
        .hero-stack {
          position: relative;
          height: 420px;
          width: 100%;
          max-width: 420px;
          margin: 0 auto;
        }
        .hero-stack-layer {
          position: absolute;
          border: 1px solid #f0dcd6;
          background: white;
          box-shadow: 0 30px 60px -24px rgba(26, 20, 16, 0.28);
          transition: transform 0.1s linear;
          will-change: transform;
        }
        .hero-stack-back {
          top: 56px;
          left: 56px;
          width: 70%;
          height: 70%;
          opacity: 0.5;
          clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px));
        }
        .hero-stack-mid {
          top: 28px;
          left: 28px;
          width: 80%;
          height: 80%;
          opacity: 0.75;
          clip-path: polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 18px 100%, 0 calc(100% - 18px));
        }
        .hero-stack-front {
          top: 0;
          left: 0;
          width: 88%;
          height: 88%;
          clip-path: polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 22px 100%, 0 calc(100% - 22px));
        }
        .hero-stack-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .hero-stack-tag {
          position: absolute;
          bottom: 14px;
          left: 14px;
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: white;
          background: linear-gradient(135deg, #c41e3a, #a01830);
          padding: 6px 12px;
          clip-path: polygon(6px 0, 100% 0, calc(100% - 6px) 100%, 0 100%);
        }

        /* =============================== SECTION HEADS ============================== */
        .section-eyebrow {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .section-eyebrow-label {
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #c41e3a;
        }
        .section-heading {
          font-family: var(--font-heading);
          font-weight: 400;
          font-size: clamp(1.7rem, 3.4vw, 2.3rem);
          letter-spacing: 0.002em;
          color: #1a1410;
          line-height: 1.15;
        }
        .ornament-line {
          width: 28px;
          height: 1px;
          background: linear-gradient(90deg, transparent, #c9a24b, transparent);
        }

        /* =========================== 3D SCROLLING MARQUEE =============================== */
        .marquee-perspective-stage {
          position: relative;
          margin-top: 36px;
          padding: 24px 0;
          perspective: 1400px;
        }
        .marquee-viewport {
          position: relative;
          overflow: hidden;
        }
        .marquee-track {
          display: flex;
          gap: 20px;
          width: max-content;
          transform-style: preserve-3d;
          animation: marquee-scroll 36s linear infinite;
        }
        .marquee-track-reverse {
          animation-direction: reverse;
        }
        .marquee-viewport:hover .marquee-track {
          animation-play-state: paused;
        }
        @keyframes marquee-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .marquee-card {
          flex-shrink: 0;
          width: 190px;
          height: 220px;
          perspective: 900px;
        }
        .marquee-card-inner {
          position: relative;
          width: 100%;
          height: 100%;
          border: 1px solid #f0dcd6;
          background: #ffffff;
          clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px));
          box-shadow: 0 22px 44px -20px rgba(26, 20, 16, 0.3);
          overflow: hidden;
          transform: rotateY(0deg) rotateX(4deg) translateZ(0);
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s ease;
        }
        .marquee-card:nth-child(odd) .marquee-card-inner {
          transform: rotateY(-2deg) rotateX(3deg) translateZ(0);
        }
        .marquee-card:nth-child(even) .marquee-card-inner {
          transform: rotateY(2deg) rotateX(-3deg) translateZ(0);
        }
        .marquee-card:hover .marquee-card-inner {
          transform: rotateY(0deg) rotateX(0deg) translateZ(26px) scale(1.05);
          box-shadow: 0 36px 64px -20px rgba(196, 30, 58, 0.4);
        }
        .marquee-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .marquee-card-index {
          position: absolute;
          top: 10px;
          left: 10px;
          font-family: var(--font-heading);
          font-size: 11px;
          color: white;
          background: rgba(26, 20, 16, 0.55);
          padding: 3px 8px;
          z-index: 2;
        }
        .marquee-card-sheen {
          position: absolute;
          inset: 0;
          background: linear-gradient(120deg, transparent 30%, rgba(255, 255, 255, 0.22) 48%, transparent 65%);
          transform: translateX(-120%);
          transition: transform 0.7s ease;
        }
        .marquee-card:hover .marquee-card-sheen {
          transform: translateX(120%);
        }
        .marquee-fade {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 100px;
          z-index: 3;
          pointer-events: none;
        }
        .marquee-fade-left {
          left: 0;
          background: linear-gradient(to right, #fcfaf8, transparent);
        }
        .marquee-fade-right {
          right: 0;
          background: linear-gradient(to left, #fcfaf8, transparent);
        }
        @media (max-width: 640px) {
          .marquee-fade { width: 40px; }
          .marquee-card { width: 150px; height: 180px; }
        }

        /* ================================ FORMAT BANNER ============================== */
        .format-banner {
          position: relative;
          padding: 38px 36px;
          background: linear-gradient(135deg, #1a1410 0%, #2a1c18 100%);
          clip-path: polygon(0 22px, 22px 0, 100% 0, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0 100%);
          overflow: hidden;
        }
        .format-banner-edge {
          position: absolute;
          inset: 0;
          pointer-events: none;
          clip-path: polygon(0 22px, 22px 0, 100% 0, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0 100%);
          background: linear-gradient(135deg, rgba(196, 30, 58, 0.5), transparent 40%, transparent 60%, rgba(201, 162, 75, 0.4));
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          padding: 1.5px;
          -webkit-mask-composite: xor;
          mask-composite: exclude;
        }
        .format-banner-label {
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #c9a24b;
          margin-bottom: 18px;
          text-align: center;
        }
        .format-chip-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 10px;
        }
        .format-chip-static {
          padding: 9px 18px;
          font-size: 12.5px;
          font-weight: 700;
          letter-spacing: 0.04em;
          color: white;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.18);
          clip-path: polygon(7px 0, 100% 0, calc(100% - 7px) 100%, 0 100%);
        }

        /* ================================ FORM SHELL ================================ */
        .form-shell {
          position: relative;
          border: 1px solid #f0dcd6;
          background: rgba(255, 255, 255, 0.88);
          backdrop-filter: blur(20px);
          clip-path: polygon(0 26px, 26px 0, 100% 0, 100% calc(100% - 26px), calc(100% - 26px) 100%, 0 100%);
          box-shadow: 0 36px 80px -32px rgba(26, 20, 16, 0.28);
        }
        .form-shell-edge {
          position: absolute;
          inset: 0;
          pointer-events: none;
          clip-path: polygon(0 26px, 26px 0, 100% 0, 100% calc(100% - 26px), calc(100% - 26px) 100%, 0 100%);
          background: linear-gradient(135deg, rgba(196, 30, 58, 0.5), transparent 30%, transparent 70%, rgba(201, 162, 75, 0.4));
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          padding: 1.5px;
          -webkit-mask-composite: xor;
          mask-composite: exclude;
        }
        .form-footnote {
          font-size: 11.5px;
          font-weight: 300;
          line-height: 1.5;
          color: #ab9a93;
          text-align: center;
        }

        /* ================================= FIELDS =================================== */
        .field-label {
          display: block;
          margin-bottom: 8px;
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--text-warm-muted);
        }
        .req-mark {
          color: #c41e3a;
          font-weight: 800;
        }
        .opt-mark {
          font-weight: 300;
          text-transform: none;
          letter-spacing: 0;
          color: #c2b2ac;
        }
        .field-input {
          width: 100%;
          border: 1.5px solid #ede0db;
          background: rgba(255, 255, 255, 0.65);
          padding: 13px 16px;
          font-size: 14.5px;
          font-weight: 500;
          color: #1a1410;
          outline: none;
          clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
          transition: border-color 0.25s ease, box-shadow 0.25s ease, transform 0.2s ease;
        }
        .field-input::placeholder {
          color: var(--text-warm-hint);
          font-weight: 300;
        }
        .field-default:hover {
          border-color: #dcc4bc;
        }
        .field-focused {
          border-color: #c41e3a;
          box-shadow: 0 0 0 4px rgba(196, 30, 58, 0.12), 0 8px 24px -8px rgba(196, 30, 58, 0.35);
          transform: translateY(-1px);
        }
        .field-error {
          border-color: #c41e3a;
          background: rgba(196, 30, 58, 0.03);
        }
        .field-error-text {
          margin-top: 6px;
          font-size: 12px;
          font-weight: 500;
          color: #c41e3a;
        }
        .field-select {
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='%23C41E3A' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 1rem center;
          background-size: 18px;
        }
        .char-counter {
          font-size: 11px;
          font-weight: 600;
          color: var(--text-warm-hint);
        }
        .char-counter-warn {
          color: #c9a24b;
        }
        .char-counter-error {
          color: #c41e3a;
          font-weight: 800;
        }

        /* ============================== PREF TOGGLE ================================ */
        .pref-toggle {
          display: inline-flex;
          border: 1.5px solid #ede0db;
          overflow: hidden;
          clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
        }
        .pref-option {
          padding: 10px 26px;
          font-size: 12.5px;
          font-weight: 700;
          letter-spacing: 0.04em;
          color: var(--text-warm-muted);
          background: white;
          border: none;
          cursor: pointer;
          transition: background 0.25s ease, color 0.25s ease;
        }
        .pref-active {
          background: linear-gradient(135deg, #c41e3a, #a01830);
          color: white;
        }

        /* ================================ FORMAT CHIPS ============================== */
        .chip-row {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .format-chip {
          padding: 8px 16px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.03em;
          color: var(--text-warm);
          background: #fff7f4;
          border: 1.5px solid #f0dcd6;
          clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .format-chip:hover {
          border-color: #e3b8bc;
        }
        .format-chip-active {
          background: linear-gradient(135deg, #c41e3a, #a01830);
          border-color: #c41e3a;
          color: white;
          box-shadow: 0 6px 16px -6px rgba(196, 30, 58, 0.5);
        }

        /* ================================ DROPZONE =================================== */
        .dropzone {
          position: relative;
          border: 1.5px dashed #e3c2bd;
          background: rgba(255, 247, 244, 0.4);
          clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px));
          transition: border-color 0.25s ease, background 0.25s ease;
        }
        .dropzone-active {
          border-color: #c41e3a;
          background: rgba(196, 30, 58, 0.05);
        }
        .dropzone-label {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 26px 16px;
          cursor: pointer;
          text-align: center;
        }
        .dropzone-icon {
          color: #c41e3a;
        }
        .dropzone-text {
          font-size: 13px;
          font-weight: 400;
          color: var(--text-warm-muted);
        }
        .dropzone-filename {
          font-weight: 700;
          color: #1a1410;
        }

        /* ================================ SUBMIT BUTTON ============================== */
        .submit-button {
          position: relative;
          display: flex;
          width: 100%;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          clip-path: polygon(14px 0, 100% 0, calc(100% - 14px) 100%, 0 100%);
          background: linear-gradient(135deg, #c41e3a 0%, #a01830 100%);
          padding: 17px 24px;
          font-size: 13.5px;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: white;
          border: none;
          cursor: pointer;
          box-shadow: 0 14px 30px -12px rgba(196, 30, 58, 0.55);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .submit-button:not(:disabled):hover {
          transform: translateY(-2px);
          box-shadow: 0 20px 38px -12px rgba(196, 30, 58, 0.65);
        }
        .submit-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
        .spinner {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          border: 2px solid rgba(255, 255, 255, 0.35);
          border-top-color: white;
          animation: spin 0.7s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .reset-link {
          font-size: 13px;
          font-weight: 700;
          color: #c41e3a;
          background: none;
          border: none;
          cursor: pointer;
          text-decoration: underline;
          text-decoration-thickness: 2px;
          text-underline-offset: 4px;
          transition: opacity 0.2s ease;
        }
        .reset-link:hover {
          opacity: 0.7;
        }

        /* ================================ SUCCESS STATE ============================== */
        .success-mark {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 60px;
          height: 60px;
          clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);
          background: linear-gradient(135deg, #2e9e5b, #1f7a45);
          box-shadow: 0 14px 30px -10px rgba(46, 158, 91, 0.5);
          animation: pop-in 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        @keyframes pop-in {
          0% { transform: scale(0); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }

        @media (prefers-reduced-motion: reduce) {
          .mesh-blob,
          .eyebrow-dot,
          .heading-thin,
          .spinner,
          .success-mark {
            animation: none !important;
          }
          .hero-stack-layer,
          .marquee-card-inner,
          .marquee-card-sheen {
            transition: none !important;
          }
          .cta-button,
          .submit-button,
          .field-input {
            transition: none !important;
          }
        }
      `}</style>
    </main>
  );
}