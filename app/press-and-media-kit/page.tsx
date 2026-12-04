import type { Metadata } from "next";
import PressKitView from "@/components/sections/press-and-media-kit/PressKitView";

export async function generateMetadata(): Promise<Metadata> {
  "use cache";
  const { resolveStaticMetadata } = await import("@/lib/cms/staticPages");
  return resolveStaticMetadata("/press-and-media-kit", {
    title: "Dr. Mona Dahiya Media Kit | Press Bio, Photos & Contact",
    description:
      "Official media kit for Dr. Mona Dahiya, Gold Medalist IVF & Reproductive Medicine Specialist (25+ yrs exp). Download press bio, high-res photos & contacts.",
  });
}

export default function PressAndMediaKitPage() {
  return <PressKitView />;
}
