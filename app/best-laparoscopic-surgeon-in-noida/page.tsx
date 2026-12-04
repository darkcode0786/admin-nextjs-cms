import type { Metadata } from "next";

import LaparoscopyHero from "@/components/sections/best-laparoscopic-surgeon-in-noida/LaparoscopyHero";
import MedicalRegistration from "@/components/sections/MedicalRegistration";
import LaparoscopyIndicationsAndChecklist from "@/components/sections/best-laparoscopic-surgeon-in-noida/LaparoscopyIndicationsAndChecklist";
import LaparoscopyProtocolAndWhy from "@/components/sections/best-laparoscopic-surgeon-in-noida/LaparoscopyProtocolAndWhy";
import LaparoscopyReviews from "@/components/sections/best-laparoscopic-surgeon-in-noida/LaparoscopyReviews";
import IvfSuccessClinics from "@/components/sections/ivf-stories/IvfSuccessClinics";
import LaparoscopyCostAndFaq from "@/components/sections/best-laparoscopic-surgeon-in-noida/LaparoscopyCostAndFaq";
import LaparoscopyRelatedTreatments from "@/components/sections/best-laparoscopic-surgeon-in-noida/LaparoscopyRelatedTreatments";
import AboutConsultation from "@/components/sections/about-mona-dahiya/AboutConsultation";
import AboutParenthoodCta from "@/components/sections/about-mona-dahiya/AboutParenthoodCta";

import { SectionReveal } from "@/components/ui/Reveal";

export async function generateMetadata(): Promise<Metadata> {
  "use cache";
  const { resolveStaticMetadata } = await import("@/lib/cms/staticPages");
  return resolveStaticMetadata("/best-laparoscopic-surgeon-in-noida", {
  title:
    "Fertility Laparoscopy & Operative Hysteroscopy in Noida | Dr. Mona Dahiya",
  description:
    "Minimally invasive fertility-enhancing laparoscopy and operative hysteroscopy with Dr. Mona Dahiya across Noida, Delhi and Ghaziabad.",
  });
}

export default function LaparoscopyHysteroscopyPage() {
  return (
    <main className="flex min-h-screen flex-col bg-pink">
      <LaparoscopyHero />

      <SectionReveal>
        <MedicalRegistration
          councilRegLabels={{
            DMC: "DMC registration number",
            MCI: "MCI registration number",
            UPMC: "UPMC registration number",
          }}
        />
      </SectionReveal>

      <LaparoscopyIndicationsAndChecklist />

      <LaparoscopyProtocolAndWhy />

      <SectionReveal delay={0.04}>
        <LaparoscopyReviews />
      </SectionReveal>

      <SectionReveal delay={0.04}>
        <IvfSuccessClinics />
      </SectionReveal>

      <LaparoscopyCostAndFaq />

      <SectionReveal delay={0.04}>
        <LaparoscopyRelatedTreatments />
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
          subtitle={
            <>
              Book an in-clinic consultation with Dr. Mona Dahiya in Noida,
              Ghaziabad or Delhi, or an online review of your reports. Direct
              line:{" "}
              <a
                href="tel:+919267982924"
                className="font-medium text-blue hover:text-rose"
              >
                +91 92679 82924
              </a>
              .
            </>
          }
          appendContacts={false}
          consultationDuration=""
          defaultClinic="Noida"
          sectionBg="bg-white"
        />
      </SectionReveal>

      <SectionReveal delay={0.04}>
        <AboutParenthoodCta />
      </SectionReveal>
    </main>
  );
}
