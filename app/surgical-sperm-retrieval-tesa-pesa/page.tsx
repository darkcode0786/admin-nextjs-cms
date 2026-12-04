import type { Metadata } from "next";

import SurgicalSpermRetrievalHero from "@/components/sections/surgical-sperm-retrieval-tesa-pesa/SurgicalSpermRetrievalHero";
import MedicalRegistration from "@/components/sections/MedicalRegistration";
import VideoInsightsSection from "@/components/sections/VideoInsightsSection";
import SurgicalSpermRetrievalTechniques from "@/components/sections/surgical-sperm-retrieval-tesa-pesa/SurgicalSpermRetrievalTechniques";
import SurgicalSpermRetrievalIndicationsAndChecklist from "@/components/sections/surgical-sperm-retrieval-tesa-pesa/SurgicalSpermRetrievalIndicationsAndChecklist";
import SurgicalSpermRetrievalProtocolWhyAndCase from "@/components/sections/surgical-sperm-retrieval-tesa-pesa/SurgicalSpermRetrievalProtocolWhyAndCase";
import SurgicalSpermRetrievalCostAndFaq from "@/components/sections/surgical-sperm-retrieval-tesa-pesa/SurgicalSpermRetrievalCostAndFaq";
import SurgicalSpermRetrievalRelatedTreatments from "@/components/sections/surgical-sperm-retrieval-tesa-pesa/SurgicalSpermRetrievalRelatedTreatments";
import AboutConsultation from "@/components/sections/about-mona-dahiya/AboutConsultation";
import AboutParenthoodCta from "@/components/sections/about-mona-dahiya/AboutParenthoodCta";

import { SectionReveal } from "@/components/ui/Reveal";

export async function generateMetadata(): Promise<Metadata> {
  "use cache";
  const { resolveStaticMetadata } = await import("@/lib/cms/staticPages");
  return resolveStaticMetadata("/surgical-sperm-retrieval-tesa-pesa", {
  title:
    "Surgical Sperm Retrieval (TESA, PESA & Micro-TESE) in Delhi, Noida & Ghaziabad | Dr. Mona Dahiya",
  description:
    "PESA, TESA and Micro-TESE with Dr. Mona Dahiya — surgical sperm retrieval from epididymis or testis, scheduled with ICSI across Delhi, Noida and Ghaziabad.",
  });
}

export default function SurgicalSpermRetrievalPage() {
  return (
    <main className="flex min-h-screen flex-col bg-pink">
      <SurgicalSpermRetrievalHero />

      <SectionReveal>
        <MedicalRegistration
          councilRegLabels={{
            DMC: "DMC registration number",
            MCI: "MCI registration number",
            UPMC: "UPMC registration number",
          }}
        />
      </SectionReveal>

      <SectionReveal delay={0.04}>
        <VideoInsightsSection
          title="TESA & PESA Surgical Sperm Retrieval Explained"
          imageSrc="/Video-section-images/Surgical-Sperm-Retrieval.jpg"
          imageAlt="Dr. Mona Dahiya explaining TESA and PESA surgical sperm retrieval"
        />
      </SectionReveal>

      <SectionReveal delay={0.04}>
        <SurgicalSpermRetrievalTechniques />
      </SectionReveal>

      <SurgicalSpermRetrievalIndicationsAndChecklist />

      <SurgicalSpermRetrievalProtocolWhyAndCase />

      <SurgicalSpermRetrievalCostAndFaq />

      <SectionReveal delay={0.04}>
        <SurgicalSpermRetrievalRelatedTreatments />
      </SectionReveal>

      <SectionReveal delay={0.04}>
        <AboutConsultation
          sectionId="book-consultation"
          eyebrow="Next step"
          title={
            <>
              Book an In-Clinic or
              <br />
              Online Consultation
            </>
          }
          subtitle="Book an in-clinic consultation with Dr. Mona Dahiya in South Delhi, Noida or Ghaziabad, or schedule an online consultation to review your cycle history."
          appendContacts={false}
          consultationDuration=""
          defaultClinic="Delhi"
          sectionBg="bg-white"
        />
      </SectionReveal>

      <SectionReveal delay={0.04}>
        <AboutParenthoodCta />
      </SectionReveal>
    </main>
  );
}
