import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full, out);
    else if (name.endsWith(".tsx")) out.push(full);
  }
  return out;
}

function firstImage(source) {
  const match = source.match(/["'](\/(?:pageBanner|images)\/[^"']+\.(?:jpe?g|png|webp))["']/i);
  return match ? match[1] : "";
}

const images = {};
const sections = path.join(root, "components", "sections");
for (const folder of fs.readdirSync(sections)) {
  const dir = path.join(sections, folder);
  if (!fs.statSync(dir).isDirectory()) continue;
  const heroes = walk(dir).filter((file) => /hero/i.test(path.basename(file)));
  const files = heroes.length ? heroes : walk(dir);
  for (const file of files) {
    const image = firstImage(fs.readFileSync(file, "utf8"));
    if (image) {
      images[`/${folder}`] = image;
      break;
    }
  }
}

const site = JSON.parse(fs.readFileSync(path.join(root, "data", "site.json"), "utf8"));
const home = site.hero?.slides?.[0]?.image || site.hero?.backgroundImage || "";
if (home) images["/"] = home;

const pages = walk(path.join(root, "app")).filter((file) => file.endsWith(`${path.sep}page.tsx`) && !file.includes(`${path.sep}admin${path.sep}`));
for (const page of pages) {
  const rel = path.relative(path.join(root, "app"), page).replace(/\\/g, "/");
  const route = rel === "page.tsx" ? "/" : `/${rel.replace(/\/page\.tsx$/, "")}`;
  if (images[route]) continue;
  const image = firstImage(fs.readFileSync(page, "utf8"));
  if (image) images[route] = image;
}

if (images["/ivf-cost-emi"] && !images["/ivf-cost-insurance-financing"]) {
  images["/ivf-cost-insurance-financing"] = images["/ivf-cost-emi"];
}

fs.writeFileSync(path.join(root, "data", "staticPageImages.json"), JSON.stringify(images));
console.log(Object.keys(images).length, "images");
