import { Caveat, Archivo_Black } from "next/font/google";

// Handwritten notes on the story slides
const hand = Caveat({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-hand" });

// Extra-heavy headings used by some posts
const display = Archivo_Black({ subsets: ["latin"], weight: "400", variable: "--font-display" });

/** className that makes both font variables available */
export const blogFonts = `${hand.variable} ${display.variable}`;