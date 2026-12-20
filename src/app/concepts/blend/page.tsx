import type { Metadata } from "next";
import { Anybody, Hanken_Grotesk } from "next/font/google";
import BlendPage from "@/components/concepts/blend/BlendPage";

const anybody = Anybody({ subsets: ["latin"], axes: ["wdth"], variable: "--font-anybody", display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });

export const metadata: Metadata = {
  title: "Abhay Parashar | Software Engineer · 2026 CS Graduate",
  description:
    "Nanaimo, BC · Full-stack engineer seeking a junior role in Canada. Explore a nonprofit CRM, a SQL diagram editor and a React debugging story.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <BlendPage fontClass={`${anybody.variable} ${hanken.variable}`} />;
}
