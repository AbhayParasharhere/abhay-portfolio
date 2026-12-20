import { Anybody, Hanken_Grotesk } from "next/font/google";

// Declared once so both routes that render the page share the same font files.
const anybody = Anybody({ subsets: ["latin"], axes: ["wdth"], variable: "--font-anybody", display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });

export const blendFontClass = `${anybody.variable} ${hanken.variable}`;
