/**
 * Color palette reference constants
 */
export const COLORS = {
  /** Japan Red / Crimson */
  redJP: "#BC002D",
  /** Indonesia Red */
  redID: "#FF0000",
  /** White */
  white: "#FFFFFF",
} as const;

export type ColorKey = keyof typeof COLORS;
