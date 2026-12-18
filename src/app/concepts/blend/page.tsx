import type { Metadata } from "next";
import { Anybody, Hanken_Grotesk } from "next/font/google";
import BlendPage from "@/components/concepts/blend/BlendPage";

const anybody = Anybody({ subsets: ["latin"], axes: ["wdth"], variable: "--font-anybody", display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });

export const metadata: Metadata = {
  title: "Abhay Parashar | Full-Stack Engineer",
  description:
    "Full-stack engineer out of Nanaimo. Shipping real products to real users since 2024. Open to full-time engineering roles in Canada.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <BlendPage fontClass={`${anybody.variable} ${hanken.variable}`} />;
}
