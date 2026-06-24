export const BUSINESS = {
  name: "DigiVector Hub",
  phone: "+1 (913) 899-5840",
  phoneHref: "tel:+19138995840",
  email: "support@digivectorhub.us",
  emailHref: "mailto:support@digivectorhub.us",
  address: "Fremont, California, USA",
  locationShort: "Fremont, CA",
  foundedYear: 2022,
  hours: "24 / 7 Support",
} as const;

/** Canonical stats — keep consistent across all pages */
export const SITE_STATS = {
  designsDelivered: 2000,
  designsLabel: "2,000+",
  satisfaction: 98,
  satisfactionLabel: "98%",
  happyClients: 500,
  clientsLabel: "500+",
  turnaroundHours: 24,
  turnaroundLabel: "24h",
  yearsExperience: 4,
  yearsLabel: "4+",
  vectorFormats: 6,
  patchTypes: 4,
  backingOptions: 6,
} as const;

export const TRUST_PILLARS = [
  {
    title: "Embroidery Digitizing",
    body: "We set underlay, density, and pull compensation so the design runs on your machine without constant thread breaks.",
    service: "Embroidery Digitizing",
  },
  {
    title: "Vector Conversion",
    body: "Logos come back in AI, EPS, SVG, and PDF with layers and colors separated for your print shop or supplier.",
    service: "Vector Art",
  },
  {
    title: "Custom Patches",
    body: "Patch orders include digitized stitch files and a PNG proof so you can sign off before anything is stitched.",
    service: "Custom Patches",
  },
  {
    title: "24-Hour Turnaround",
    body: "Standard orders are turned around within 24 hours. Revisions stay free until you approve the file.",
    service: "All Services",
  },
] as const;

export const FOOTER_SERVICE_LINKS = [
  { label: "Embroidery Digitizing", href: "/embroidery-digitizing" },
  { label: "Vector Art Conversion", href: "/vector-art" },
  { label: "Custom Patches", href: "/patches" },
  { label: "Get a Quote", href: "/#quote" },
] as const;

export const FOOTER_COMPANY_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blogs" },
  { label: "Contact", href: "/contact-us" },
] as const;

export const NAV_PORTFOLIO_LINKS = [
  { label: "Embroidery Portfolio", href: "/embroidery-digitizing", desc: "See our stitch work in detail" },
  { label: "Vector Art Portfolio", href: "/vector-art", desc: "Clean, scalable artwork gallery" },
  { label: "Patches Portfolio", href: "/patches", desc: "Custom patch design gallery" },
] as const;
