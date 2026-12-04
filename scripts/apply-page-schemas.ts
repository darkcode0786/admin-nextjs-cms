import { readFileSync } from "fs";
import path from "path";

function loadEnvFile(file: string) {
  const text = readFileSync(path.resolve(process.cwd(), file), "utf8");
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq < 0) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = value;
  }
}

loadEnvFile(".env.local");

const SITE = "https://drmonadahiya.com";
const CLINIC = SITE;

const PROCEDURES = new Set([
  "/ivf-treatment",
  "/intracytoplasmic-sperm-injection-icsi-treatment",
  "/iui-treatment",
  "/frozen-embryo-transfer",
  "/blastocyst-transfer",
  "/minimal-stimulation-mini-ivf",
  "/best-laser-assisted-hatching-doctor-in-noida",
  "/best-egg-freezing-center-in-noida",
  "/semen-sperm-freezing",
  "/embryo-cryopreservation",
  "/oncofertility-cancer-fertility-preservation",
  "/platelet-rich-plasma-prp-ivf-treatment-in-noida",
  "/best-laparoscopic-surgeon-in-noida",
  "/hysteroscopy-treatment",
  "/donor-gametes",
  "/surgical-sperm-retrieval-tesa-pesa",
  "/second-opinion-failed-ivf",
]);

const CONDITIONS = new Set([
  "/female-infertility-treatment",
  "/best-low-amh-treatment-in-noida",
  "/best-pcos-pcod-treatment-centre-in-noida",
  "/endometriosis-fertility-treatment",
  "/fallopian-tube-blockage-treatment",
  "/miscarriage-treatment-in-noida",
  "/recurrent-implantation-failure-rif",
  "/male-infertility-treatment",
  "/azoospermia-treatment",
  "/low-sperm-count-oligospermia",
]);

const TESTS = new Set([
  "/preimplantation-genetic-testing-pgt-center-in-noida",
  "/endometrial-receptivity-analysis-era-test-in-noida",
  "/follicular-ultrasound",
  "/sperm-dna-fragmentation-test",
]);

const CITIES = new Set([
  "/best-ivf-doctor-in-noida",
  "/best-ivf-doctor-in-ghaziabad",
  "/best-ivf-doctor-in-delhi",
  "/best-iui-doctor-in-noida",
  "/best-iui-doctor-in-delhi",
  "/best-iui-doctor-in-ghaziabad",
  "/best-female-infertility-doctor-in-noida",
  "/best-male-infertility-doctor-in-noida",
]);

const COLLECTIONS = new Set([
  "/success-stories",
  "/ivf-stories",
  "/low-amh-stories",
  "/pcos-stories",
  "/iui-stories",
  "/best-ivf-patient-reviews",
  "/our-services",
  "/gallery",
  "/news-and-media",
  "/blog",
]);

const PAGES = new Set([
  "/location",
  "/contact-us",
  "/international-ivf-patient",
  "/ivf-consultation-online",
  "/book-appointment",
  "/privacy-policy",
  "/terms-of-service",
  "/medical-disclaimer",
  "/refund-cancellation-policy",
  "/art-compliance-ethics",
  "/ivf-cost-insurance-financing",
  "/ivf-cost-emi",
  "/fertility-assessment-quiz",
  "/editorial-policy",
  "/sitemap",
]);

const FAQ_PAGES = new Set(["/ivf-faqs", "/comprehensive-ivf-faqs"]);

function cityName(pagePath: string) {
  if (pagePath.includes("ghaziabad")) return "Ghaziabad";
  if (pagePath.includes("delhi")) return "Delhi";
  return "Noida";
}

function homeSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalClinic",
        "@id": CLINIC,
        name: "Little Angel IVF — Dr. Mona Dahiya",
        url: CLINIC,
        telephone: "+91-92679-82924",
        medicalSpecialty: "Reproductive",
        address: {
          "@type": "PostalAddress",
          streetAddress: "3rd Floor, K-06, above FirstCry, Baraula, Sector 49",
          addressLocality: "Noida",
          addressRegion: "UP",
          postalCode: "201301",
          addressCountry: "IN",
        },
        employee: { "@id": `${CLINIC}#doctor` },
      },
      {
        "@type": "Physician",
        "@id": `${CLINIC}#doctor`,
        name: "Dr. Mona Dahiya",
        medicalSpecialty: "ReproductiveEndocrinology",
        jobTitle: "Senior Fertility Specialist",
        affiliation: { "@id": CLINIC },
        url: `${SITE}/about-mona-dahiya`,
      },
    ],
  };
}

function schemaFor(pagePath: string, title: string, description: string, reviewed: string) {
  const pageUrl = pagePath === "/" ? SITE : `${SITE}${pagePath}`;
  if (pagePath === "/") return homeSchema();
  if (FAQ_PAGES.has(pagePath)) return null;
  if (pagePath === "/about-mona-dahiya" || pagePath === "/press-and-media-kit") {
    return {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      mainEntity: { "@id": CLINIC },
    };
  }
  if (PROCEDURES.has(pagePath)) {
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "MedicalWebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: title,
          description,
          lastReviewed: reviewed,
          reviewedBy: { "@id": CLINIC },
          about: { "@id": `${pageUrl}#procedure` },
        },
        {
          "@type": "MedicalProcedure",
          "@id": `${pageUrl}#procedure`,
          name: title,
          description,
          medicalSpecialty: "Reproductive",
          provider: { "@id": CLINIC },
          performer: { "@id": CLINIC },
        },
      ],
    };
  }
  if (CONDITIONS.has(pagePath) || TESTS.has(pagePath)) {
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "MedicalWebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: title,
          description,
          lastReviewed: reviewed,
          reviewedBy: { "@id": CLINIC },
          about: { "@id": `${pageUrl}#entity` },
        },
        {
          "@type": TESTS.has(pagePath) ? "MedicalTest" : "MedicalCondition",
          "@id": `${pageUrl}#entity`,
          name: title,
          description,
          associatedAnatomy: { "@type": "AnatomicalSystem", name: "Reproductive System" },
          possibleTreatment: {
            "@type": "MedicalTherapy",
            name: "Assisted Reproductive Technology (ART)",
            provider: { "@id": CLINIC },
          },
        },
      ],
    };
  }
  if (CITIES.has(pagePath)) {
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "MedicalWebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: title,
          description,
          mainEntity: { "@id": `${CLINIC}#doctor` },
        },
        {
          "@type": "Physician",
          "@id": `${CLINIC}#doctor`,
          name: "Dr. Mona Dahiya",
          medicalSpecialty: "ReproductiveEndocrinology",
          worksFor: { "@id": CLINIC },
          areaServed: { "@type": "City", name: cityName(pagePath) },
        },
      ],
    };
  }
  if (COLLECTIONS.has(pagePath)) {
    return {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      about: { "@id": CLINIC },
      publisher: { "@id": CLINIC },
    };
  }
  if (PAGES.has(pagePath)) {
    return {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      publisher: { "@id": CLINIC },
    };
  }
  return null;
}

async function main() {
  const { connectDb } = await import("../lib/db/mongoose");
  const { StaticPageModel } = await import("../lib/models/StaticPage");
  await connectDb();
  const docs = await StaticPageModel.find();
  let updated = 0;
  const skipped: string[] = [];
  for (const doc of docs) {
    const title = String(doc.seo?.metaTitle || doc.label || "").trim();
    const description = String(doc.seo?.metaDescription || "").trim();
    const reviewed = doc.updatedAt ? new Date(doc.updatedAt).toISOString().slice(0, 10) : "2026-12-03";
    const schema = schemaFor(doc.path, title, description, reviewed);
    if (!schema) {
      if (FAQ_PAGES.has(doc.path)) {
        doc.seo.schemaMarkup = "";
        doc.markModified("seo");
        await doc.save();
        updated += 1;
      } else skipped.push(doc.path);
      continue;
    }
    doc.seo.schemaMarkup = JSON.stringify(schema, null, 2);
    doc.markModified("seo");
    await doc.save();
    updated += 1;
  }
  console.log("updated", updated);
  console.log("left unchanged", skipped.join(", ") || "none");
}

main().then(() => process.exit(0)).catch((error) => {
  console.error(error);
  process.exit(1);
});
