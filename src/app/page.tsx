import BlendPage from "@/components/concepts/blend/BlendPage";
import { blendFontClass } from "@/components/concepts/blend/fonts";

// The live home page. The earlier layout is kept in git history (main at 16ad375).
export default function Home() {
  return <BlendPage fontClass={blendFontClass} />;
}
