import type { Metadata } from "next";

import GalleryHero from "@/components/sections/gallery/GalleryHero";
import GalleryGrid from "@/components/sections/gallery/GalleryGrid";
import MedicalRegistration from "@/components/sections/MedicalRegistration";
import AboutParenthoodCta from "@/components/sections/about-mona-dahiya/AboutParenthoodCta";

import { SectionReveal } from "@/components/ui/Reveal";

export async function generateMetadata(): Promise<Metadata> {
  "use cache";
  const { resolveStaticMetadata } = await import("@/lib/cms/staticPages");
  return resolveStaticMetadata("/gallery", {
  title: "Gallery | Dr. Mona Dahiya Fertility & IVF Centres",
  description:
    "Photo gallery of Dr. Mona Dahiya's IVF clinics across Delhi, Noida, Ghaziabad, medical events, and felicitation ceremonies.",
  });
}

export default function GalleryPage() {
  return (
    <main className="flex min-h-screen flex-col bg-pink">
      {/* 1. Gallery Hero matching Screenshot */}
      <GalleryHero />



      {/* 3. Medical Registration Councils matching Screenshot */}
      <SectionReveal>
        <MedicalRegistration />
      </SectionReveal>

      {/* 2. Photo Gallery Grid */}
      <SectionReveal>
        <GalleryGrid />
      </SectionReveal>

      {/* 4. Take your first step towards parenthood CTA matching Screenshot */}
      <SectionReveal delay={0.04}>
        <AboutParenthoodCta />
      </SectionReveal>
    </main>
  );
}
