export const EMBROIDERY_PRICING = [
  { label: "Starter", price: "$1", unit: "per 1,000 stitches", stitches: "Up to 1,000 stitches" },
  { label: "Left Chest / Hat Logo", price: "$10", unit: "flat rate", stitches: "5,000 – 8,000 stitches" },
  { label: "Jacket / Bag — Simple", price: "$15", unit: "flat rate", stitches: "8\" × 8\" design area" },
  { label: "Jacket / Bag — Complex", price: "$15+", unit: "custom quote", stitches: "8\" × 8\" and above" },
] as const;

export const VECTOR_PRICING = [
  { label: "Simple Logo", price: "$10", unit: "flat rate", complexity: "Low complexity" },
  { label: "Medium Logo", price: "$15 – $20", unit: "flat rate", complexity: "Moderate complexity" },
  { label: "Complex Artwork", price: "$25 – $35", unit: "flat rate", complexity: "High complexity" },
] as const;

/** Lowest entry prices shown in nav / hero tags */
export const PRICING_FROM = {
  embroidery: "$1",
  embroideryTag: "From $1",
  embroideryUnit: "per 1,000 stitches",
  vector: "$10",
  vectorTag: "From $10",
  vectorUnit: "flat rate",
  patches: "Custom quote",
  patchesTag: "Custom quote",
} as const;

export const PRICING_RANGES = {
  embroidery: "$1 – $15+",
  vector: "$10 – $35",
} as const;
