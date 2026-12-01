import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { HeroFullWidthBanner, HeroMobileBanner } from "@/components/ui/HeroFullWidthBanner";
import { getSiteUrl } from "@/data/sitemapData";

const PATH = "/editorial-policy";
const url = `${getSiteUrl()}${PATH}`;

export const metadata: Metadata = {
  title: "Medical Editorial Policy & Content Review Process | Dr. Mona Dahiya",
  description:
    "Learn how clinical guides, fertility protocols, and patient resources on drmonadahiya.com are researched, reviewed, and medically verified by Dr. Mona Dahiya.",
  alternates: { canonical: url },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["WebPage", "AboutPage"],
  "@id": `${url}#webpage`,
  url,
  name: "Medical Editorial Policy & Content Review Process",
  inLanguage: "en-IN",
  dateModified: "2026-12-01",
  reviewedBy: { "@type": "Physician", name: "Dr. Mona Dahiya" },
  isPartOf: { "@type": "WebSite", url: `${getSiteUrl()}/` },
};

const steps: [string, string][] = [
  [
    "Written with reference to current published literature and standard textbooks",
    "by experienced medical writers specialising in writing about this subject.",
  ],
  [
    "Carefully read through in detail and critically appraised",
    "by Dr. Mona Dahiya, to confirm appropriateness and correctness of diagnoses, investigations and drugs and dosages used in protocols and procedures, success rates and other relevant points of interest and concern to patients. Dr. Mona Dahiya is a Gold Medalist in MBBS and MD (OBG) and has in excess of 25 years experience practising and teaching gynaecology, fertility medicine and embryology.",
  ],
  [
    "Reviewed with respect to provisions under",
    "the ART Act 2021 and the Surrogacy Act 2021 and with ICMR recommendations.",
  ],
  [
    "Finally edited to convey information as simply and plainly as possible,",
    "while remaining accurate and precise in description, especially when explaining complex topics and terminology, for example, ovarian reserve assessment, various types of PGT, embryo appearance and grading.",
  ],
];

const sources = [
  "MoHFW, ICMR, NMC",
  "ESHRE, ASRM and RCOG",
  "various papers and studies published in reputed journals, such as PubMed, Human Reproduction, Fertility and Sterility, J Human Rep Sci.",
];

const audits = [
  "Major pages on each treatment, tests, investigation, diagnosis and so on would be critically re-reviewed at 6-12 monthly intervals.",
  "As and when amendments or changes are made to any relevant legislation, ART or ICMR recommendations, or there are changes to standard practice, the relevant page would be amended.",
  "Date of last review and “Medically reviewed by Dr. Mona Dahiya” appears on the relevant page.",
];

const independence = [
  "No drug house, pathology or other company has paid drmonadahiya.com to give favourable mention, profile, listing, ranking or otherwise to their product, test, drug or procedure.",
  "The benefits and shortcomings of all tests and other procedures, including invasive ones, such as ICSI, forms of PGT, ERA and PRP of the ovaries, would be highlighted, to enable patients to be better informed and formulate suitable questions for their doctor at their visit.",
];

const clinics: [string, string][] = [
  ["Delhi", "B. No. 41, 1st Floor, Ring Road, Block Q, Lajpat Nagar IV"],
  ["Noida", "3rd Floor, K-06 (above First Cry), Baraula, Sector 49"],
  ["Ghaziabad", "2nd Floor, RDC, C-53A (opposite Bikanerwala), Sector 15 and 10, Raj Nagar"],
];

function Tick() {
  return (
    <span
      className="inline-flex size-[26px] shrink-0 items-center justify-center rounded-lg bg-rose text-sm font-bold text-white"
      aria-hidden
    >
      ✓
    </span>
  );
}

function Card({ title, body, n }: { title: string; body: string; n: number }) {
  return (
    <div className="rounded-[20px] border border-rose/20 bg-white p-5 shadow-[0_10px_30px_rgba(232,62,116,0.07)]">
      <div className="mb-3 inline-flex size-9 items-center justify-center rounded-full bg-navy font-bold text-white">
        {n}
      </div>
      <h3 className="mb-2.5 text-[15px] leading-snug font-semibold text-ink">{title}</h3>
      <p className="text-[13.5px] leading-relaxed text-ink/80">{body}</p>
    </div>
  );
}

function TickCard({ body }: { body: string }) {
  return (
    <div className="flex items-start gap-3 rounded-[20px] border border-rose/20 bg-white p-5 shadow-[0_10px_30px_rgba(232,62,116,0.07)]">
      <Tick />
      <p className="text-[13.5px] leading-relaxed text-ink/80">{body}</p>
    </div>
  );
}

function Section({
  label,
  title,
  intro,
  bg,
  children,
}: {
  label: string;
  title: string;
  intro?: string;
  bg: "pink" | "white";
  children: React.ReactNode;
}) {
  return (
    <section className={`${bg === "pink" ? "bg-pink" : "bg-white"} py-8 sm:py-10 lg:py-12`}>
      <div className="page-container">
        <p className="text-xs font-bold tracking-wide text-rose">{label}</p>
        <h2 className="mt-2 font-serif text-[1.65rem] leading-[1.18] font-normal tracking-tight text-ink sm:text-[2.1rem] lg:text-[2.35rem]">
          {title}
        </h2>
        {intro ? <p className="mt-2.5 max-w-3xl text-ink/75">{intro}</p> : null}
        {children}
      </div>
    </section>
  );
}

export default function EditorialPolicyPage() {
  return (
    <main className="flex min-h-screen flex-col bg-pink">
      <JsonLd data={jsonLd} />

      <section
        className="editorial-hero relative flex flex-col justify-center overflow-hidden pb-6 sm:pb-8 lg:pb-0"
        style={{ background: "var(--pink)" }}
      >
        <HeroFullWidthBanner
          src="/pageBanner/M0500491.jpg"
          alt="Dr. Mona Dahiya - Editorial Policy"
        />
        <div className="page-container relative z-10 w-full pt-4 sm:pt-5 lg:pt-0">
          <div>
          <Breadcrumb items={[{ label: "Legal" }, { label: "Editorial Policy" }]} />
          <p className="mt-5 text-[12px] font-bold tracking-[0.12em] text-rose uppercase sm:text-[13px]">
            Legal • Editorial Policy
          </p>
          <h1 className="font-serif mt-2.5 text-[1.65rem] leading-[1.18] font-normal tracking-tight text-ink sm:text-[2.1rem] lg:text-[2.35rem] xl:text-[2.55rem]">
            Medical Editor and review process for all clinical information
          </h1>
          <p className="mt-4 text-[15.5px] leading-relaxed text-ink/75">
            A woman wishing to conceive naturally or with fertility treatment will want reliable and trustworthy information to assist her in making the best decisions regarding her treatment. All information provided on drmonadahiya.com has been prepared with this in mind, to be informative, factual and as non-alarming and non-sensationalistic as possible.
          </p>
          <p className="mt-2.5 text-[15.5px] leading-relaxed text-ink/75">
            All information relating to tests, investigations, conditions, treatments and procedures, and answers to common questions (FAQs) has been prepared and reviewed as described under this policy.
          </p>
          <p className="mt-5 text-[13px] text-ink/75">
            <b className="text-ink">Last Updated:</b> December 2026 &nbsp;|&nbsp;{" "}
            <b className="text-ink">Approved By:</b> Dr. Mona Dahiya (MBBS(Gold Medallist), MD(Gold Medallist), DNB(Obs &amp; Gynae), Fellowship in IVF, Reproductive Medicine &amp; IVF Specialist)
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/book-appointment"
              className="inline-flex items-center justify-center rounded-full bg-rose px-6 py-2.5 text-[13.5px] font-bold text-white shadow-[0_8px_20px_rgba(232,62,116,0.28)] transition-all hover:bg-rose-dark active:scale-95"
            >
              Book at our Clinic
            </Link>
            <Link
              href="/ivf-consultation-online"
              className="inline-flex items-center justify-center rounded-full bg-blue px-6 py-2.5 text-[13.5px] font-bold text-white transition-all hover:bg-blue-dark active:scale-95"
            >
              Request Online Consultation
            </Link>
          </div>
          <div className="relative z-10 mt-5 flex flex-wrap gap-2.5 pb-2">
            {[
              "Medically Reviewed",
              "Products and treatments never paid for or endorsed",
              "In accordance with the provisions of ART Act 2021 and ICMR recommendations",
            ].map((pill) => (
              <span key={pill} className="rounded-full border border-rose/25 bg-white px-3.5 py-1 text-xs font-medium text-ink">
                {pill}
              </span>
            ))}
          </div>
          </div>
          <HeroMobileBanner src="/pageBanner/M0500491.jpg" alt="Dr. Mona Dahiya - Editorial Policy" />
        </div>
      </section>

      <Section
        label="Section 1"
        title="Methodology to prepare and approve all medical information"
        intro="All pages providing medical information have been prepared and approved using the following process:"
        bg="pink"
      >
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, body], index) => (
            <Card key={title} n={index + 1} title={title} body={body} />
          ))}
        </div>
      </Section>

      <Section
        label="Section 2"
        title="Reference material used"
        intro="Medical and scientific data and facts given are derived from reputable sources. No attempt is made to quote or rely on information available from unreliable sources, such as other websites, discussion groups and pamphlets. These include publications and recommendations of:"
        bg="white"
      >
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {sources.map((body) => (
            <TickCard key={body} body={body} />
          ))}
        </div>
        <p className="mt-5 rounded-xl border border-rose/20 border-l-4 border-l-rose bg-white px-5 py-4 text-[13.5px] text-ink/80">
          Success rates quoted would mention relevant age group and whether eggs are the patient&apos;s own or donated, and would specify if these represent number of pregnancies achieved after transfer of one or more embryos and/or the number of babies born.
        </p>
      </Section>

      <Section
        label="Section 3"
        title="Periodicity of review"
        intro="In view of continual developments in the field of fertility medicine and embryology:"
        bg="pink"
      >
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {audits.map((body) => (
            <TickCard key={body} body={body} />
          ))}
        </div>
      </Section>

      <Section
        label="Section 4"
        title="Objective information without bias or commercial interest"
        bg="white"
      >
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {independence.map((body) => (
            <TickCard key={body} body={body} />
          ))}
        </div>
      </Section>

      <section className="bg-pink py-8 sm:py-10 lg:py-12">
        <div className="page-container">
          <div className="rounded-3xl bg-navy p-7 text-white sm:p-8">
            <p className="text-xs font-bold tracking-wide text-rose">Section 5</p>
            <h2 className="font-serif mt-2 text-[1.65rem] leading-[1.18] font-normal tracking-tight sm:text-[2.1rem]">
              Disclaimer
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/85">
              All information given here is purely for general guidance and awareness only. No individual diagnosis or plan of management can be advised on this basis. Outcomes are variable and depend on many factors relating to each individual patient and her specific problem.
            </p>
          </div>
        </div>
      </section>

      <Section
        label="Section 6"
        title="Comments, suggestions and corrections"
        intro="It is our endeavour that all information given on this website should be correct and up-to-date. Readers who feel any information given may be erroneous, misleading, incomplete or otherwise unclear are invited to write to us at:"
        bg="white"
      >
        <div className="mt-6 max-w-3xl rounded-[20px] border border-rose/20 bg-white p-6 shadow-[0_10px_30px_rgba(232,62,116,0.07)]">
          <ul className="list-disc space-y-2.5 pl-5 text-sm text-ink/85 marker:text-rose">
            <li>
              <strong>Email:</strong>{" "}
              <a className="font-semibold text-blue hover:underline" href="mailto:info@drmonadahiya.com">
                info@drmonadahiya.com
              </a>
            </li>
            <li>
              <strong>Call:</strong>{" "}
              <a className="font-semibold text-blue hover:underline" href="tel:+919267982924">
                +91 92679 82924
              </a>
            </li>
            <li>
              <strong>Our Clinics:</strong>
              <ul className="mt-1.5 list-disc space-y-1.5 pl-5 marker:text-rose">
                {clinics.map(([city, address]) => (
                  <li key={city}>
                    <strong>{city}</strong> - {address}
                  </li>
                ))}
              </ul>
            </li>
          </ul>
          <p className="mt-4 text-sm text-ink/80">
            All such comments will be noted and carefully considered by the relevant doctor. We would endeavour to reply within 5 working days.
          </p>
        </div>
      </Section>

      <section className="editorial-cta bg-navy px-5 py-11 text-center text-white">
        <h2 className="font-serif text-[1.3rem] font-normal sm:text-[1.9rem]">
          Start your family building journey...
        </h2>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link
            href="/book-appointment"
            className="inline-flex rounded-full bg-rose px-6 py-2.5 text-[13.5px] font-bold text-white hover:bg-rose-dark"
          >
            Book an Appointment at our Clinic
          </Link>
          <Link
            href="/ivf-consultation-online"
            className="inline-flex rounded-full bg-blue px-6 py-2.5 text-[13.5px] font-bold text-white hover:bg-blue-dark"
          >
            for Online Consultation
          </Link>
        </div>
      </section>
    </main>
  );
}
