export const BUSINESS = {
  name: "DigiVector Hub",
  phone: "(510) 836-6100",
  phoneHref: "tel:+15108366100",
  email: "support@digivectorhub.us",
  emailHref: "mailto:support@digivectorhub.us",
  address: "Fremont, California, USA",
  locationShort: "Fremont, CA",
  foundedYear: 2018,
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
  yearsExperience: 7,
  yearsLabel: "7+",
  vectorFormats: 6,
  patchTypes: 4,
  backingOptions: 6,
} as const;

export const TRUST_PILLARS = [
  {
    title: "Stitch-Perfect Digitizing",
    body: "Clean underlay, proper density, and files tested before delivery — ready for production runs.",
    service: "Embroidery Digitizing",
  },
  {
    title: "Scalable Vector Art",
    body: "Layered, editable vector files built for print, embroidery, signage, and web use.",
    service: "Vector Art Conversion",
  },
  {
    title: "Custom Patch Production",
    body: "Digitizing, borders, backing options, and bulk-ready files for embroidered and PVC patches.",
    service: "Custom Patches",
  },
  {
    title: "24-Hour Turnaround",
    body: "Standard orders delivered within 24 hours with free revisions until you approve the file.",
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
