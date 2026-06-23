import { BUSINESS, SITE_STATS } from "@/lib/site-data";
import { PRICING_FROM, PRICING_RANGES } from "@/lib/pricing";

export type FaqItem = { q: string; a: string };

const REVISIONS_ANSWER =
  "Yes. Free revisions are included on every order until you approve the final file — no extra charge.";

const DIGITAL_TURNAROUND_ANSWER = `Standard digitizing and vector file delivery is ${SITE_STATS.turnaroundLabel} (${SITE_STATS.turnaroundHours}-hour turnaround). Rush same-day delivery is available on simpler designs for an additional fee — ask when you submit.`;

export const EMBROIDERY_FAQS: FaqItem[] = [
  {
    q: "What embroidery file formats do you deliver?",
    a: "We deliver production-ready files in DST, PES, EXP, JEF, VP3, XXX, and HUS — plus AI/EPS source when needed. All major machine formats are included at no extra cost.",
  },
  {
    q: "How fast is embroidery digitizing turnaround?",
    a: DIGITAL_TURNAROUND_ANSWER,
  },
  {
    q: "Do you include free revisions?",
    a: REVISIONS_ANSWER,
  },
  {
    q: "Do you test-stitch before delivery?",
    a: "Yes. Every file is test-stitched on real fabric to check density, registration, and color sequencing before we send your production-ready file.",
  },
  {
    q: "How much does embroidery digitizing cost?",
    a: `Pricing starts at ${PRICING_FROM.embroidery} ${PRICING_FROM.embroideryUnit}. Left-chest and hat logos are $10 flat, jacket and bag designs from $15, and complex artwork from $15+. Full range: ${PRICING_RANGES.embroidery}. Visit our pricing page for all tiers.`,
  },
  {
    q: "Can you digitize from a low-resolution image?",
    a: "In most cases, yes. Digitizing is stitch-path based, not a direct trace, so we can often rebuild clean results from JPG, PNG, or PDF references even when the source image is not perfect.",
  },
];

export const VECTOR_FAQS: FaqItem[] = [
  {
    q: "What vector formats do I receive?",
    a: "You receive layered, editable files in AI, EPS, SVG, and PDF. CDR and DXF are also available on request for laser cutting, signage, or specialty production.",
  },
  {
    q: "How fast is vector art turnaround?",
    a: DIGITAL_TURNAROUND_ANSWER,
  },
  {
    q: "Are free revisions included?",
    a: REVISIONS_ANSWER,
  },
  {
    q: "How much does vector art conversion cost?",
    a: `Simple logos start at ${PRICING_FROM.vector} flat rate. Medium complexity runs $15–$20, and complex artwork is $25–$35. Full range: ${PRICING_RANGES.vector}. Visit our pricing page for tier details.`,
  },
  {
    q: "What files can I upload to get started?",
    a: "Send JPG, PNG, PDF, GIF, AI, or EPS — whatever you have. Higher resolution helps, but we can often redraw from phone photos or low-res logos when needed.",
  },
  {
    q: "What's the difference between vector art and embroidery digitizing?",
    a: "Vector art creates scalable line and shape data for print, signage, and cutting. Embroidery digitizing converts artwork into stitch-by-stitch machine instructions (DST, PES, etc.) that an embroidery machine runs on fabric.",
  },
];

export const PATCHES_FAQS: FaqItem[] = [
  {
    q: "Do you make physical patches and digitized patch files?",
    a: "Yes — both. We deliver patch-ready digitized embroidery files for your own production, and we also manufacture physical custom patches (embroidered, woven, PVC, and chenille) with your choice of backing.",
  },
  {
    q: "What's the minimum order quantity for custom patches?",
    a: "Minimums depend on patch type and size, but we handle small sample batches for approval as well as large bulk orders for teams, brands, and uniform suppliers. Contact us with your quantity for an exact quote.",
  },
  {
    q: "Which backing type should I choose?",
    a: "Iron-on works well for garments and quick application. Velcro (hook & loop) is best when patches need to be removable. Sew-on is the most permanent option for heavy-use uniforms and gear. We also offer adhesive, pin back, and magnetic backing.",
  },
  {
    q: "Can you match exact thread or PMS colors?",
    a: "Yes. We match against standard embroidery thread charts and PMS/Pantone references so patch colors stay consistent with your brand guidelines.",
  },
  {
    q: "How long does patch turnaround take?",
    a: `Patch-ready digitized files follow our standard ${SITE_STATS.turnaroundLabel} digital delivery. Physical patches: a sample is typically produced within a few days for your approval, then full production usually completes in one to two weeks depending on quantity and complexity.`,
  },
  {
    q: "How is custom patch pricing calculated?",
    a: `Patch pricing is a ${PRICING_FROM.patchesTag.toLowerCase()} based on patch type, size, quantity, border style, and backing. Digitized patch files follow our embroidery pricing from ${PRICING_FROM.embroidery} ${PRICING_FROM.embroideryUnit}. Submit your artwork for an exact quote before production begins.`,
  },
];

/** Pricing page “Good to Know” — aligned with service FAQs */
export const PRICING_NOTES: string[] = [
  "All embroidery prices are based on final stitch count after digitizing. Complex designs are quoted before production begins.",
  "Vector art pricing depends on source image quality and the number of path elements required.",
  `Standard digital delivery is ${SITE_STATS.turnaroundLabel}. Rush same-day is available on simpler designs for an additional fee.`,
  "Free revisions are included on every order until you approve the final file.",
  "Custom physical patches are quoted by type, size, quantity, and backing — contact us for bulk and wholesale rates.",
  `Questions? ${BUSINESS.email} · ${BUSINESS.phone}`,
];
