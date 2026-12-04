import type { Metadata } from "next";

import RifHero from "@/components/sections/recurrent-implantation-failure-rif/RifHero";
import MedicalRegistration from "@/components/sections/MedicalRegistration";
import VideoInsightsSection from "@/components/sections/VideoInsightsSection";
import RifWhatAndIndications from "@/components/sections/recurrent-implantation-failure-rif/RifWhatAndIndications";
import RifProtocolWhyAndCase from "@/components/sections/recurrent-implantation-failure-rif/RifProtocolWhyAndCase";
import RifCost from "@/components/sections/recurrent-implantation-failure-rif/RifCost";
import IvfSuccessClinics from "@/components/sections/ivf-stories/IvfSuccessClinics";
import RifFaq from "@/components/sections/recurrent-implantation-failure-rif/RifFaq";
import RifRelatedTreatments from "@/components/sections/recurrent-implantation-failure-rif/RifRelatedTreatments";
import AboutConsultation from "@/components/sections/about-mona-dahiya/AboutConsultation";
import AboutParenthoodCta from "@/components/sections/about-mona-dahiya/AboutParenthoodCta";

import { SectionReveal } from "@/components/ui/Reveal";

export async function generateMetadata(): Promise<Metadata> {
  "use cache";
  const { resolveStaticMetadata } = await import("@/lib/cms/staticPages");
  return resolveStaticMetadata("/recurrent-implantation-failure-rif", {
  title:
    "Recurrent Implantation Failure Treatment in Delhi, Noida & Ghaziabad | Dr. Mona Dahiya",
  description:
    "RIF is when there is no pregnancy after transfer of more than 2 blastocyst of good grade. Second opinion for failed IVF transfers by Dr. Mona Dahiya.",
  });
}

export default function RifPage() {
  return (
    <main className="flex min-h-screen flex-col bg-pink">
      <RifHero />

      <SectionReveal>
        <MedicalRegistration />
      </SectionReveal>

      <SectionReveal delay={0.04}>
        <VideoInsightsSection
          title="Recurrent Implantation Failure: Causes & Solutions Explained"
          imageSrc="/Video-section-images/Recurrent-Implantation-Failure.jpg"
          imageAlt="Dr. Mona Dahiya explaining why embryos fail to implant and RIF solutions"
        />
      </SectionReveal>

      <RifWhatAndIndications />

      <RifProtocolWhyAndCase />

      <SectionReveal delay={0.04}>
        <RifCost />
      </SectionReveal>

      <SectionReveal delay={0.04}>
        <IvfSuccessClinics
          eyebrow="Consultation for Recurrent Implantation Failure"
          title="Book a Consultation at Our Clinics"
          subtitle="We have clinics in Noida, Ghaziabad and Delhi. Can also consult you online."
        />
      </SectionReveal>

      <SectionReveal delay={0.04}>
        <RifFaq />
      </SectionReveal>

      <SectionReveal delay={0.04}>
        <RifRelatedTreatments />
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
