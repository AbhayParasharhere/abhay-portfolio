import type { Metadata } from "next";
import { Outfit, DM_Sans } from "next/font/google";
import SiteChrome from "@/components/SiteChrome";
import Analytics from "@/components/Analytics";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Abhay Parashar | Software Engineer · 2026 CS Graduate",
  description:
    "Nanaimo, BC · Full-stack engineer seeking a junior role in Canada. Explore a nonprofit CRM, a SQL diagram editor and a React debugging story.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${outfit.variable} ${dmSans.variable} font-sans bg-navy text-slate-400 antialiased relative min-h-screen selection:bg-teal/30 selection:text-teal-light`}>
        <SiteChrome />
        <Analytics />

        <main className="relative z-10 flex flex-col w-full">
          {children}
        </main>
      </body>
    </html>
  );
}
