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

function plain(value: string) {
  return value.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
}

async function main() {
  const extracted = JSON.parse(readFileSync("data/staticPageFaqs.json", "utf8")) as Record<string, { question: string; answer: string }[]>;
  const { connectDb } = await import("../lib/db/mongoose");
  const { StaticPageModel } = await import("../lib/models/StaticPage");
  await connectDb();
  let updated = 0;
  for (const [pagePath, faqs] of Object.entries(extracted)) {
    const doc = await StaticPageModel.findOne({ path: pagePath });
    if (!doc || !Array.isArray(doc.faqs)) continue;
    const byQuestion = new Map(faqs.map((item) => [item.question.trim(), item.answer]));
    let changed = false;
    doc.faqs = doc.faqs.map((item: { question: string; answer: string }) => {
      const linked = byQuestion.get(String(item.question || "").trim());
      if (!linked || !linked.includes("<a ") || String(item.answer || "").includes("<a ")) return item;
      if (plain(linked) !== plain(String(item.answer || ""))) return item;
      changed = true;
      return { question: item.question, answer: linked };
    });
    if (changed) {
      doc.markModified("faqs");
      await doc.save();
      updated += 1;
    }
  }
  console.log("pages updated with existing links:", updated);
}

main().then(() => process.exit(0)).catch((error) => {
  console.error(error);
  process.exit(1);
});
