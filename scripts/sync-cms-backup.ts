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

const backupPath = path.resolve(process.argv[2] || "");
if (!backupPath || backupPath === path.resolve("")) {
  console.error("Usage: npx tsx scripts/sync-cms-backup.ts /path/to/cms-backup.json");
  process.exit(1);
}

async function main() {
  const backup = JSON.parse(readFileSync(backupPath, "utf8"));
  const { connectDb } = await import("../lib/db/mongoose");
  const { BlogModel } = await import("../lib/models/Blog");
  const { LocationModel } = await import("../lib/models/Location");
  await connectDb();

  let blogs = 0;
  for (const item of backup.blogs || []) {
    await BlogModel.findOneAndUpdate(
      { slug: item.slug },
      {
        slug: item.slug,
        status: item.status === "published" ? "published" : "draft",
        author: item.author || "Dr. Mona Dahiya",
        content: item.content,
        seo: item.seo || {},
      },
      { upsert: true, new: true },
    );
    blogs += 1;
  }

  let locations = 0;
  for (const item of backup.locations || []) {
    await LocationModel.findOneAndUpdate(
      { slug: item.slug },
      {
        slug: item.slug,
        status: item.status === "published" ? "published" : "draft",
        city: item.city || "",
        region: item.region || "",
        content: item.content,
        seo: item.seo || {},
      },
      { upsert: true, new: true },
    );
    locations += 1;
  }

  console.log("blogs synced", blogs, "locations synced", locations);
}

main().then(() => process.exit(0)).catch((error) => {
  console.error(error);
  process.exit(1);
});
