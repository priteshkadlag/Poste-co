import { Cormorant_Garamond, DM_Sans, Libre_Baskerville, Mrs_Saint_Delafield } from "next/font/google";

export const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const dmSans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-dmsans",
  display: "swap",
});

/* Stand-in for Californian Signature (the deck's script). Swap via next/font/local when licensed. */
export const script = Mrs_Saint_Delafield({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-signature",
  display: "swap",
});

/* Rudra Spiritual Pursuits brand type, used only on its case study, so it is not preloaded site-wide. */
export const baskerville = Libre_Baskerville({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-baskerville",
  display: "swap",
  preload: false,
});
