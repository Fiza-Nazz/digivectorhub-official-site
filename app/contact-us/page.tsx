"use client";

import Link from "next/link";
import { useState, useEffect, useRef, useCallback } from "react";
import { BUSINESS, SITE_STATS } from "@/lib/site-data";
import { submitContactForm } from "@/lib/submit-contact";

/* ============================================================================
   CONSTANTS
============================================================================ */

const CONTACT = {
  phone: BUSINESS.phone,
  phoneHref: BUSINESS.phoneHref,
  email: BUSINESS.email,
  hours: BUSINESS.hours,
  address: BUSINESS.address,
};

const SUBJECT_OPTIONS = [
  { value: "Embroidery Digitizing", label: "Embroidery Digitizing" },
  { value: "Vector Art", label: "Vector Art Conversion" },
  { value: "Custom Patches", label: "Custom Patches" },
  { value: "Bulk Order", label: "Bulk / Wholesale Order" },
  { value: "General", label: "General Inquiry" },
];

const BUDGET_OPTIONS = [
  { value: "under-100", label: "Under $100" },
  { value: "100-500", label: "$100 – $500" },
  { value: "500-2000", label: "$500 – $2,000" },
  { value: "2000-plus", label: "$2,000+" },
];

const TIMELINE_OPTIONS = [
  { value: "rush", label: "Rush (Same Day)" },
  { value: "standard", label: "Standard (24h)" },
  { value: "flexible", label: "Flexible" },
];

const FORMAT_OPTIONS = ["DST", "PES", "EXP", "JEF", "AI / EPS", "Not sure"];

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

/* ============================================================================
   HOOKS
============================================================================ */

function useTilt<T extends HTMLElement>(strength = 10) {
  const ref = useRef<T | null>(null);

  const onMouseMove = useCallback(
    (e: React.MouseEvent<T>) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${x * strength}deg) rotateX(${-y * strength}deg) translateZ(0px)`;
      el.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
      el.style.setProperty("--my", `${(y + 0.5) * 100}%`);
    },
    [strength]
  );

  const onMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = `perspective(900px) rotateY(0deg) rotateX(0deg) translateZ(0px)`;
  }, []);

  return { ref, onMouseMove, onMouseLeave };
}

function useReveal<T extends HTMLElement = HTMLDivElement>() {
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
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return { ref, visible };
}

function useCountUp(target: number, durationMs = 1400, start: boolean) {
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
   VALIDATION
============================================================================ */

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.fullName.trim()) errors.fullName = "Name is required.";
  else if (form.fullName.trim().length < 2) errors.fullName = "Name looks too short.";

  if (!form.email.trim()) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = "Enter a valid email.";

  if (form.phone && !/^[\d\s()+\-.]{7,20}$/.test(form.phone)) errors.phone = "Enter a valid phone number.";

  if (!form.subject) errors.subject = "Choose a topic.";

  if (!form.message.trim()) errors.message = "Tell us about the job.";
  else if (form.message.trim().length < 12) errors.message = "Add a few more details.";
  else if (form.message.length > MESSAGE_LIMIT) errors.message = "Message is too long.";

  return errors;
}

/* ============================================================================
   COMPONENT
============================================================================ */

export default function ContactUsPage() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  useEffect(() => setMounted(true), []);

  const phoneTilt = useTilt<HTMLDivElement>(7);
  const emailTilt = useTilt<HTMLDivElement>(7);
  const addressTilt = useTilt<HTMLDivElement>(7);
  const formTilt = useTilt<HTMLDivElement>(2);
  const heroReveal = useReveal<HTMLDivElement>();
  const statsReveal = useReveal<HTMLDivElement>();

  const filesStat = useCountUp(SITE_STATS.designsDelivered, 1600, statsReveal.visible);
  const onTimeStat = useCountUp(SITE_STATS.satisfaction, 1400, statsReveal.visible);
  const clientStat = useCountUp(SITE_STATS.happyClients, 1500, statsReveal.visible);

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
    setTouched({
      fullName: true,
      email: true,
      phone: true,
      subject: true,
      message: true,
    });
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
        formSource: "Contact Page",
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
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="mesh-blob mesh-blob-1" />
        <div className="mesh-blob mesh-blob-2" />
        <div className="mesh-blob mesh-blob-3" />
        <div className="grain-overlay" />
        <svg className="absolute inset-0 h-full w-full opacity-[0.035]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="stitch" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="11" x2="22" y2="11" stroke="#1A1410" strokeWidth="1" strokeDasharray="4 5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#stitch)" />
        </svg>
        <div className="diag-slash diag-slash-1" />
        <div className="diag-slash diag-slash-2" />
      </div>

      <div className="relative z-10 px-6 pb-28 pt-32 md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          {/* ================================== HERO ================================== */}
          <div
            ref={heroReveal.ref}
            className={`mx-auto max-w-2xl text-center transition-all duration-1000 ease-out ${
              heroReveal.visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <span className="eyebrow-badge">
              <span className="eyebrow-dot" />
              Contact Us
            </span>

            <h1 className="hero-heading mt-6">
              <span className="hero-line-thin block">GET IN TOUCH</span>
              <span className="hero-accent block">ABOUT YOUR ORDER</span>
            </h1>

            <p className="mx-auto mt-6 max-w-lg text-[15px] font-normal leading-relaxed text-[#7A6962]">
              Need a quote on embroidery digitizing, vector art, or custom patches? Call, email, or use the form below. We usually reply within a few hours on business days.
            </p>
          </div>

          {/* ============================= TRUST STAT STRIP ============================= */}
          <div
            ref={statsReveal.ref}
            className={`mx-auto mt-12 grid max-w-3xl grid-cols-1 sm:grid-cols-3 gap-px overflow-hidden transition-all duration-1000 ease-out ${
              statsReveal.visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
            style={{ background: "#E5D2CC" }}
          >
            <div className="stat-block">
              <p className="stat-number-big">{filesStat.toLocaleString()}+</p>
              <p className="stat-label-thin">Files Completed</p>
            </div>
            <div className="stat-block">
              <p className="stat-number-big">{onTimeStat}%</p>
              <p className="stat-label-thin">Client Satisfaction</p>
            </div>
            <div className="stat-block">
              <p className="stat-number-big">{clientStat}+</p>
              <p className="stat-label-thin">Businesses Served</p>
            </div>
          </div>

          {/* ================================== BODY =================================== */}
          <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
            {/* ------------------------------- LEFT COLUMN ------------------------------ */}
            <div
              className={`space-y-5 transition-all duration-1000 ease-out delay-150 ${
                mounted ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
            >
              <div
                ref={phoneTilt.ref}
                onMouseMove={phoneTilt.onMouseMove}
                onMouseLeave={phoneTilt.onMouseLeave}
                className="contact-card group"
              >
                <div className="card-glow" />
                <div className="card-corner-cut" />
                <div className="relative z-10">
                  <div className="card-icon">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M6.6 10.8c1.4 2.9 3.7 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.5 21 3 13.5 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .8-.3 1.1L6.6 10.8Z"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <p className="card-label">Phone</p>
                  <a href={CONTACT.phoneHref} className="card-value">
                    {CONTACT.phone}
                  </a>
                  <p className="mt-1.5 flex items-center gap-1.5 text-[12px] font-light text-[#9A8A83]">
                    <span className="live-dot" />
                    {CONTACT.hours}
                  </p>
                </div>
              </div>

              <div
                ref={emailTilt.ref}
                onMouseMove={emailTilt.onMouseMove}
                onMouseLeave={emailTilt.onMouseLeave}
                className="contact-card group"
              >
                <div className="card-glow" />
                <div className="card-corner-cut" />
                <div className="relative z-10">
                  <div className="card-icon">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M3 6.5 12 13l9-6.5M4.5 5h15c.8 0 1.5.7 1.5 1.5v11c0 .8-.7 1.5-1.5 1.5h-15c-.8 0-1.5-.7-1.5-1.5v-11c0-.8.7-1.5 1.5-1.5Z"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <p className="card-label">Email</p>
                  <a href={`mailto:${CONTACT.email}`} className="card-value break-all text-[17px]">
                    {CONTACT.email}
                  </a>
                </div>
              </div>

              <div
                ref={addressTilt.ref}
                onMouseMove={addressTilt.onMouseMove}
                onMouseLeave={addressTilt.onMouseLeave}
                className="contact-card group"
              >
                <div className="card-glow" />
                <div className="card-corner-cut" />
                <div className="relative z-10">
                  <div className="card-icon">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 21s7-7.1 7-12a7 7 0 1 0-14 0c0 4.9 7 12 7 12Z"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinejoin="round"
                      />
                      <circle cx="12" cy="9" r="2.4" stroke="currentColor" strokeWidth="1.7" />
                    </svg>
                  </div>
                  <p className="card-label">Studio</p>
                  <p className="card-value text-[17px]">{CONTACT.address}</p>
                </div>
              </div>

              <Link href="/#quote" className="cta-button group">
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Get a Free Quote
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="cta-shine" />
              </Link>
            </div>

            {/* ----------------------------- RIGHT COLUMN / FORM ----------------------------- */}
            <div
              ref={formTilt.ref}
              onMouseMove={formTilt.onMouseMove}
              onMouseLeave={formTilt.onMouseLeave}
              className={`form-shell transition-all duration-1000 ease-out delay-300 ${
                mounted ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="form-shell-edge" />
              <div className="relative z-10 p-7 md:p-10" style={{ transform: "translateZ(20px)" }}>
                {submitted ? (
                  <div className="flex flex-col items-center py-14 text-center">
                    <div className="success-mark">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <h2 className="mt-7 font-display text-[26px] font-black tracking-tight text-[#1A1410]">
                      MESSAGE SENT
                    </h2>
                    <p className="mt-3 max-w-xs text-[14px] font-normal leading-relaxed text-[#7A6962]">
                      Thanks for reaching out. We will review your message and get back to you with pricing and next steps.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setSubmitError(null);
                        setSelectedFile(null);
                      }}
                      className="reset-link mt-7"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="mb-8 flex items-center gap-3">
                      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#E5D2CC] to-[#E5D2CC]" />
                      <span className="form-kicker">SEND A MESSAGE</span>
                      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#E5D2CC] to-[#E5D2CC]" />
                    </div>

                    <form onSubmit={handleSubmit} noValidate className="space-y-6">
                      {/* ---- Name / Company ---- */}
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

                      {/* ---- Email / Phone ---- */}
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
                            placeholder={CONTACT.phone}
                          />
                          {touched.phone && errors.phone && <p className="field-error-text">{errors.phone}</p>}
                        </div>
                      </div>

                      {/* ---- Preferred contact method ---- */}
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

                      {/* ---- Subject ---- */}
                      <div>
                        <label htmlFor="subject" className="field-label">
                          Subject <span className="req-mark">*</span>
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
                            Select a topic
                          </option>
                          {SUBJECT_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                        {touched.subject && errors.subject && <p className="field-error-text">{errors.subject}</p>}
                      </div>

                      {/* ---- Budget / Timeline ---- */}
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

                      {/* ---- File format chips ---- */}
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

                      {/* ---- File upload dropzone ---- */}
                      <div>
                        <label className="field-label">
                          Design Reference <span className="opt-mark">(optional)</span>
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
                            accept="image/*,.pdf,.ai,.eps,.dst,.pes"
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

                      {/* ---- Message ---- */}
                      <div>
                        <div className="flex items-center justify-between">
                          <label htmlFor="message" className="field-label">
                            Message <span className="req-mark">*</span>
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
                          placeholder="Tell us about the job: logo type, garment, colors, deadline, and anything else we should know."
                        />
                        {touched.message && errors.message && <p className="field-error-text">{errors.message}</p>}
                      </div>

                      {submitError && (
                        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-700">
                          {submitError}
                        </p>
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
                              Send Message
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
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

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
          filter: blur(80px);
          opacity: 0.22;
          will-change: transform;
        }
        .mesh-blob-1 {
          width: 520px;
          height: 520px;
          top: -180px;
          right: -120px;
          background: radial-gradient(circle, #c41e3a 0%, transparent 70%);
          animation: drift1 22s ease-in-out infinite;
        }
        .mesh-blob-2 {
          width: 420px;
          height: 420px;
          bottom: -120px;
          left: -100px;
          background: radial-gradient(circle, #7a1227 0%, transparent 70%);
          animation: drift2 26s ease-in-out infinite;
        }
        .mesh-blob-3 {
          width: 360px;
          height: 360px;
          top: 40%;
          left: 50%;
          background: radial-gradient(circle, #c9a24b 0%, transparent 70%);
          opacity: 0.12;
          animation: drift3 30s ease-in-out infinite;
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
          0%, 100% { transform: translate(-50%, 0) scale(1); }
          50% { transform: translate(-50%, -60px) scale(1.15); }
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
          background: linear-gradient(to bottom, transparent, rgba(196, 30, 58, 0.08), transparent);
          transform: rotate(18deg);
        }
        .diag-slash-1 { left: 18%; }
        .diag-slash-2 { left: 82%; }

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
        .hero-line-thin {
          font-family: var(--font-body);
          font-weight: 200;
          letter-spacing: 0.08em;
          font-size: clamp(1.3rem, 3vw, 1.9rem);
          color: #4a3d38;
        }
        .hero-accent {
          font-family: var(--font-heading);
          font-weight: 400;
          letter-spacing: 0.005em;
          font-size: clamp(2.8rem, 6.5vw, 5rem);
          background: linear-gradient(100deg, #c41e3a 10%, #7a1227 55%, #c41e3a 90%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: shine-text 6s linear infinite;
        }
        @keyframes shine-text {
          to { background-position: 200% center; }
        }

        /* ============================== STAT STRIP ================================ */
        .stat-block {
          background: #fcfaf8;
          padding: 26px 16px;
          text-align: center;
        }
        .stat-number-big {
          font-family: var(--font-heading);
          font-size: clamp(1.6rem, 3vw, 2.1rem);
          color: #1a1410;
        }
        .stat-label-thin {
          margin-top: 4px;
          font-size: 10.5px;
          font-weight: 300;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-warm-muted);
        }

        /* ============================= CONTACT CARDS =============================== */
        .contact-card {
          position: relative;
          border: 1px solid #f0dcd6;
          background: linear-gradient(155deg, #ffffff 0%, #fff7f4 100%);
          padding: 24px;
          overflow: hidden;
          cursor: pointer;
          clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px));
          transition: box-shadow 0.35s ease, border-color 0.35s ease;
          will-change: transform;
        }
        .contact-card:hover {
          border-color: #e3b8bc;
          box-shadow: 0 20px 45px -20px rgba(196, 30, 58, 0.35), 0 4px 14px -6px rgba(26, 20, 16, 0.08);
        }
        .card-corner-cut {
          position: absolute;
          top: 0;
          right: 0;
          width: 20px;
          height: 20px;
          background: linear-gradient(135deg, transparent 50%, rgba(196, 30, 58, 0.18) 50%);
        }
        .card-glow {
          position: absolute;
          inset: 0;
          opacity: 0;
          transition: opacity 0.35s ease;
          background: radial-gradient(220px circle at var(--mx, 50%) var(--my, 50%), rgba(196, 30, 58, 0.14), transparent 70%);
        }
        .contact-card:hover .card-glow {
          opacity: 1;
        }
        .card-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
          background: linear-gradient(135deg, #c41e3a, #7a1227);
          color: white;
          box-shadow: 0 8px 18px -6px rgba(196, 30, 58, 0.55);
          margin-bottom: 14px;
          transition: transform 0.35s ease;
        }
        .contact-card:hover .card-icon {
          transform: scale(1.08) rotate(-4deg);
        }
        .card-label {
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #c41e3a;
          margin-bottom: 6px;
        }
        .card-value {
          display: block;
          font-size: 20px;
          font-weight: 700;
          color: #1a1410;
          text-decoration: none;
          letter-spacing: -0.01em;
          transition: color 0.25s ease;
        }
        .contact-card:hover .card-value {
          color: #c41e3a;
        }
        .live-dot {
          width: 6px;
          height: 6px;
          background: #2e9e5b;
          display: inline-block;
          animation: pulse-dot-green 2s ease-in-out infinite;
        }
        @keyframes pulse-dot-green {
          0%, 100% { box-shadow: 0 0 0 0 rgba(46, 158, 91, 0.45); }
          50% { box-shadow: 0 0 0 4px rgba(46, 158, 91, 0); }
        }

        /* ================================ BUTTONS ================================== */
        .cta-button,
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
          text-decoration: none;
          border: none;
          cursor: pointer;
          box-shadow: 0 14px 30px -12px rgba(196, 30, 58, 0.55);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .cta-button:hover,
        .submit-button:not(:disabled):hover {
          transform: translateY(-2px);
          box-shadow: 0 20px 38px -12px rgba(196, 30, 58, 0.65);
        }
        .cta-button:active,
        .submit-button:active {
          transform: translateY(0);
        }
        .submit-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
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

        /* ================================ FORM SHELL ================================ */
        .form-shell {
          position: relative;
          border: 1px solid #f0dcd6;
          background: rgba(255, 255, 255, 0.88);
          backdrop-filter: blur(20px);
          clip-path: polygon(0 24px, 24px 0, 100% 0, 100% calc(100% - 24px), calc(100% - 24px) 100%, 0 100%);
          box-shadow: 0 30px 70px -30px rgba(26, 20, 16, 0.25);
          transition: transform 0.15s ease-out;
          will-change: transform;
        }
        .form-shell-edge {
          position: absolute;
          inset: 0;
          pointer-events: none;
          clip-path: polygon(0 24px, 24px 0, 100% 0, 100% calc(100% - 24px), calc(100% - 24px) 100%, 0 100%);
          background: linear-gradient(135deg, rgba(196, 30, 58, 0.5), transparent 30%, transparent 70%, rgba(201, 162, 75, 0.4));
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          padding: 1.5px;
          -webkit-mask-composite: xor;
          mask-composite: exclude;
        }
        .form-kicker {
          font-family: var(--font-body);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.24em;
          color: #c41e3a;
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

        @media (max-width: 640px) {
          .stat-block { padding: 16px 10px; }
          .stat-number-big { font-size: 1.4rem; }
        }

        @media (prefers-reduced-motion: reduce) {
          .mesh-blob,
          .eyebrow-dot,
          .live-dot,
          .hero-accent,
          .spinner,
          .success-mark {
            animation: none !important;
          }
          .contact-card,
          .form-shell,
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