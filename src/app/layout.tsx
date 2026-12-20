import { Outfit, DM_Sans } from "next/font/google";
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${outfit.variable} ${dmSans.variable} font-sans bg-navy text-slate-400 antialiased relative min-h-screen selection:bg-teal/30 selection:text-teal-light`}>
        <Analytics />

        <div className="relative z-10 w-full">
          {children}
        </div>
      </body>
    </html>
  );
}
