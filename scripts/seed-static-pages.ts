import { readFileSync } from "fs";
import path from "path";
import { ensureStaticPages } from "../lib/cms/staticPages";

function loadEnvFile(file: string) {
  try {
    const text = readFileSync(path.resolve(process.cwd(), file), "utf8");
    for (const line of text.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq < 0) continue;
      const key = trimmed.slice(0, eq).trim();
      let value = trimmed.slice(eq + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      if (!process.env[key]) process.env[key] = value;
    }
  } catch {
    // The shell may already have the variables.
  }
}

loadEnvFile(".env.local");

async function main() {
  await ensureStaticPages();
  const { StaticPageModel } = await import("../lib/models/StaticPage");
  console.log("static pages in database:", await StaticPageModel.countDocuments());
}

main().then(() => process.exit(0)).catch((error) => {
  console.error(error);
  process.exit(1);
});
