"use client";

import { useEffect, useRef, useState } from "react";
import type { FaqItem } from "@/lib/faqs";

function FaqAccordionItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const [maxHeight, setMaxHeight] = useState("0px");

  useEffect(() => {
    if (!innerRef.current) return;
    setMaxHeight(open ? `${innerRef.current.scrollHeight}px` : "0px");
  }, [open]);

  return (
    <div className="dv-faq-item">
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className="dv-faq-question"
        aria-expanded={open}
      >
        <span className="dv-faq-question-text">{question}</span>
        <span className={`dv-faq-icon ${open ? "dv-faq-icon-open" : ""}`}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </span>
      </button>
      <div className="dv-faq-answer" style={{ maxHeight, opacity: open ? 1 : 0 }}>
        <div ref={innerRef} className="dv-faq-answer-body">
          {answer}
        </div>
      </div>
    </div>
  );
}

type FaqSectionProps = {
  items: FaqItem[];
  sectionNum?: string;
  eyebrow?: string;
  title?: string;
  className?: string;
};

export default function FaqSection({
  items,
  sectionNum = "FAQ",
  eyebrow = "Quick Answers",
  title = "Frequently Asked Questions",
  className = "",
}: FaqSectionProps) {
  return (
    <>
      <style>{`
        .dv-faq-list { display: flex; flex-direction: column; gap: 10px; }
        .dv-faq-item {
          border: 1px solid #f0dcd6;
          background: rgba(255, 255, 255, 0.6);
          clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
          overflow: hidden;
        }
        .dv-faq-question {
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
        .dv-faq-question-text { font-size: 14.5px; font-weight: 700; color: #1a1410; }
        .dv-faq-icon {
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
        .dv-faq-icon-open { transform: rotate(45deg); }
        .dv-faq-answer { overflow: hidden; transition: max-height 0.35s ease, opacity 0.3s ease; }
        .dv-faq-answer-body {
          padding: 0 22px 20px;
          font-size: 13.5px;
          font-weight: 300;
          line-height: 1.7;
          color: var(--text-warm);
        }
        @media (prefers-reduced-motion: reduce) {
          .dv-faq-icon, .dv-faq-answer { transition: none !important; }
        }
      `}</style>
      <section className={`relative z-10 px-6 py-20 md:px-12 lg:px-20 ${className}`}>
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <div className="section-eyebrow justify-center">
              <span className="section-eyebrow-num">{sectionNum}</span>
              <span className="section-eyebrow-line" />
              <span className="section-eyebrow-label">{eyebrow}</span>
            </div>
            <h2 className="section-heading mt-3">{title}</h2>
          </div>
          <div className="dv-faq-list mt-10">
            {items.map((f) => (
              <FaqAccordionItem key={f.q} question={f.q} answer={f.a} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
