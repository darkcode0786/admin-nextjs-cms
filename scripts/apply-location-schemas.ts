import { readFileSync } from "fs";
import { locationSchemaMarkup } from "../lib/cms/locationSchema";

function loadEnvFile(file: string) {
  const text = readFileSync(file, "utf8");
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq < 0) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) process.env[key] = value;
  }
}

loadEnvFile(".env.local");

async function main() {
  const { connectDb } = await import("../lib/db/mongoose");
  const { LocationModel } = await import("../lib/models/Location");
  await connectDb();
  const docs = await LocationModel.find();
  let updated = 0;
  for (const doc of docs) {
    const content = (doc.content || {}) as {
      hero?: { title?: string; highlightLocation?: string };
      metadata?: { title?: string; description?: string };
    };
    const region = String(doc.region || "Noida");
    const city = region === "Greater Noida" ? "Noida" : region;
    const area = String(content.hero?.highlightLocation || doc.city || content.hero?.title || city);
    const title = String(doc.seo?.metaTitle || content.metadata?.title || content.hero?.title || area).trim();
    const description = String(doc.seo?.metaDescription || content.metadata?.description || "").trim();
    doc.seo.schemaMarkup = locationSchemaMarkup({
      slug: doc.slug,
      title,
      description,
      area,
      city,
    });
    doc.markModified("seo");
    await doc.save();
    updated += 1;
  }
  console.log("locations updated", updated);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
