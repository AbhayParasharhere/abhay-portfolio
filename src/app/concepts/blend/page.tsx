import type { Metadata } from "next";
import BlendPage from "@/components/concepts/blend/BlendPage";
import { blendFontClass } from "@/components/concepts/blend/fonts";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

// Same page as "/", kept as a non-indexed copy for side-by-side checks.
export default function Page() {
  return <BlendPage fontClass={blendFontClass} />;
}
