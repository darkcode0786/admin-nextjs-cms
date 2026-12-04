import fs from "node:fs";
import path from "node:path";

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full, out);
    else if (name === "page.tsx") out.push(full);
  }
  return out;
}

let count = 0;
for (const file of walk("app")) {
  const source = fs.readFileSync(file, "utf8");
  if (!source.includes("resolveStaticMetadata") || source.includes('"use cache"')) continue;
  const next = source.replace(
    /export async function generateMetadata\([^)]*\)(?:: Promise<Metadata>)? \{/,
    (match) => `${match}\n  "use cache";`,
  );
  if (next !== source) {
    fs.writeFileSync(file, next);
    count += 1;
  }
}
console.log(count);
