/**
 * Brand palette (mirrors the --color-* tokens in src/app/globals.css)
 */
export const COLORS = {
  /** Deep Burgundy Red — primary text */
  burgundy: "#A61519",
  /** Luxury Crimson — accents, hover */
  crimson: "#BC2527",
  /** Warm Ivory — page background */
  ivory: "#F9EDE6",
  /** Champagne Beige — overlays, placeholders */
  champagne: "#F1E0D4",
  /** Rose Gold — borders, dividers */
  roseGold: "#E8C3B2",
} as const;

export type ColorKey = keyof typeof COLORS;
