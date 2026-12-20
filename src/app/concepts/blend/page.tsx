import type { Metadata } from "next";
import BlendPage from "@/components/concepts/blend/BlendPage";
import { blendFontClass } from "@/components/concepts/blend/fonts";

export const metadata: Metadata = {
  title: "Abhay Parashar | Full-Stack Engineer",
  description:
    "Full-stack engineer out of Nanaimo. Shipping real products to real users since 2024. Open to full-time engineering roles in Canada.",
  robots: { index: false, follow: false },
};

// Same page as "/", kept as a non-indexed copy for side-by-side checks.
export default function Page() {
  return <BlendPage fontClass={blendFontClass} />;
}
