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

const PAGE = "/refund-cancellation-policy";
const title = "Refund & Cancellation Policy | Dr. Mona Dahiya";
const description = "Review Dr. Mona Dahiya’s refund, rescheduling & cancellation policy for online and in-clinic fertility consultations across Delhi NCR.";
const faqs = [
  {
    question: "Can fees be refunded if IVF or ICSI does not result in pregnancy?",
    answer:
      "No. Your money covers the doctor's expertise, cleanroom facilities, embryologists' time, micromanipulation and disposables used in your procedure. We cannot give a refund based on your outcome.",
  },
  {
    question: "When can a treatment package be cancelled for a partial refund?",
    answer:
      "Yes. You can cancel before starting your medications or undergoing any procedures, and you will be refunded the package balance, minus the tests you took before your cycle.",
  },
  {
    question: "Can unused fertility injections be returned?",
    answer:
      "No. Once cold-chain injections are dispensed from our pharmacy we are unable to accept returns, as they have to be kept at 2°C to 8°C.",
  },
  {
    question: "What happens to my payment if IVF is converted to IUI?",
    answer:
      "You will be billed accordingly at the IUI charges and will receive a credit for the retrieval/cleanroom/embryology costs that you haven't used.",
  },
  {
    question: "How long do approved refunds take?",
    answer:
      "Once reconciled, it can take anywhere from 14–21 business days, and it will be refunded via your previous method of payment.",
  },
];

async function main() {
  const { connectDb } = await import("../lib/db/mongoose");
  const { StaticPageModel } = await import("../lib/models/StaticPage");
  await connectDb();
  const doc =
    (await StaticPageModel.findOne({ path: PAGE })) ||
    (await StaticPageModel.findOne({ path: "/refund-and-cancellation-policy" }));
  if (!doc) throw new Error("Refund page record was not found.");
  doc.path = PAGE;
  if (typeof doc.seo?.schemaMarkup === "string") {
    doc.seo.schemaMarkup = doc.seo.schemaMarkup.replaceAll("/refund-and-cancellation-policy", "/refund-cancellation-policy");
  }
  const seo = doc.seo || {};
  seo.metaTitle = title;
  seo.metaDescription = description;
  seo.ogTitle = title;
  seo.ogDescription = description;
  seo.twitterTitle = title;
  seo.twitterDescription = description;
  seo.canonicalUrl = "https://drmonadahiya.com/refund-cancellation-policy";
  doc.seo = seo;
  doc.faqs = faqs;
  doc.markModified("seo");
  doc.markModified("faqs");
  await doc.save();
  console.log("updated", PAGE, seo.canonicalUrl);
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
