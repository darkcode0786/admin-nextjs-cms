import type { Metadata } from "next";

import DfiHero from "@/components/sections/sperm-dna-fragmentation-test/DfiHero";
import MedicalRegistration from "@/components/sections/MedicalRegistration";
import VideoInsightsSection from "@/components/sections/VideoInsightsSection";
import DfiIndicationsAndChecklist from "@/components/sections/sperm-dna-fragmentation-test/DfiIndicationsAndChecklist";
import DfiProtocolAndWhy from "@/components/sections/sperm-dna-fragmentation-test/DfiProtocolAndWhy";
import DfiCaseAndCost from "@/components/sections/sperm-dna-fragmentation-test/DfiCaseAndCost";
import DfiFaq from "@/components/sections/sperm-dna-fragmentation-test/DfiFaq";
import IvfSuccessClinics from "@/components/sections/ivf-stories/IvfSuccessClinics";
import DfiRelatedTreatments from "@/components/sections/sperm-dna-fragmentation-test/DfiRelatedTreatments";
import AboutConsultation from "@/components/sections/about-mona-dahiya/AboutConsultation";
import AboutParenthoodCta from "@/components/sections/about-mona-dahiya/AboutParenthoodCta";

import { SectionReveal } from "@/components/ui/Reveal";

export async function generateMetadata(): Promise<Metadata> {
  "use cache";
  const { resolveStaticMetadata } = await import("@/lib/cms/staticPages");
  return resolveStaticMetadata("/sperm-dna-fragmentation-test", {
  title:
    "Sperm DNA Fragmentation Index (DFI) Testing in Delhi, Noida & Ghaziabad | Dr. Mona Dahiya",
  description:
    "Sperm DNA Fragmentation Index (DFI) testing in Delhi NCR: indications, diagnostic checklist, treatment protocol, and consultation with Dr. Mona Dahiya.",
  });
}

export default function SpermDfiPage() {
  return (
    <main className="flex min-h-screen flex-col bg-pink">
      <DfiHero />

      <SectionReveal>
        <MedicalRegistration />
      </SectionReveal>

      <SectionReveal delay={0.04}>
        <VideoInsightsSection
          title="Sperm DNA Fragmentation Test: Causes & Fertility Impact"
          imageSrc="/Video-section-images/Sperm-DNA-Fragmentation-Index-(DFI).jpg"
          imageAlt="Dr. Mona Dahiya explaining Sperm DNA Fragmentation Test and hidden causes of IVF failure"
        />
      </SectionReveal>

      <DfiIndicationsAndChecklist />

      <DfiProtocolAndWhy />

      <DfiCaseAndCost />

      <SectionReveal delay={0.04}>
        <IvfSuccessClinics />
      </SectionReveal>

      <SectionReveal delay={0.04}>
        <DfiFaq />
      </SectionReveal>

      <SectionReveal delay={0.04}>
        <DfiRelatedTreatments />
      </SectionReveal>

      <SectionReveal delay={0.04}>
        <AboutConsultation
          sectionId="book-consultation"
          eyebrow="Next step"
          title="Book an In-Clinic or Online Consultation"
          subtitle="Book an in-clinic consultation with Dr. Mona Dahiya in South Delhi, Noida or Ghaziabad, or schedule an online consultation to review your cycle history."
          appendContacts={false}
        />
      </SectionReveal>

      <SectionReveal delay={0.04}>
        <AboutParenthoodCta />
      </SectionReveal>
    </main>
  );
}
