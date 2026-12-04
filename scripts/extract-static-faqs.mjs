import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walk(full, out);
    else if (name.endsWith(".tsx")) out.push(full);
  }
  return out;
}

function toHtml(raw) {
  let text = raw.replace(/\\n/g, " ").replace(/\\"/g, '"').replace(/&amp;/g, "&");
  text = text.replace(
    /<(?:Link|a)\s+[^>]*href=(?:"([^"]+)"|'([^']+)'|\{"([^"]+)"\})[^>]*>([\s\S]*?)<\/(?:Link|a)>/g,
    (_all, hrefA, hrefB, hrefC, inner) => {
      const href = (hrefA || hrefB || hrefC || "").trim();
      const label = inner.replace(/<[^>]+>/g, " ").replace(/\{[^}]*\}/g, " ").replace(/\s+/g, " ").trim();
      if (!href || !label) return label;
      return `<a href="${href}">${label}</a>`;
    },
  );
  return text
    .split(/(<a href="[^"]+">[^<]*<\/a>)/g)
    .map((part) => (part.startsWith("<a ") ? part : part.replace(/<[^>]+>/g, " ").replace(/\{[^}]*\}/g, " ")))
    .join("")
    .replace(/\s+/g, " ")
    .trim();
}

function extract(source) {
  const faqs = [];
  const re = /(?:question|q)\s*:\s*(?:"((?:\\.|[^"\\])*)"|'((?:\\.|[^'\\])*)'|`((?:\\.|[^`\\])*)`)/g;
  let match;
  while ((match = re.exec(source))) {
    const question = (match[1] || match[2] || match[3] || "").replace(/\\"/g, '"').trim();
    if (!question || question.length < 8) continue;
    const start = match.index + match[0].length;
    const next = source.slice(start, start + 4000);
    const answerMatch = next.match(
      /(?:answer|a)\s*:\s*(?:"((?:\\.|[^"\\])*)"|'((?:\\.|[^'\\])*)'|`((?:\\.|[^`\\])*)`|\(\s*<>?([\s\S]*?)<\/>?\s*\)|\(\s*<[\w.]+[^>]*>([\s\S]*?)<\/[\w.]+>\s*\))/,
    );
    const raw = answerMatch
      ? answerMatch[1] || answerMatch[2] || answerMatch[3] || answerMatch[4] || answerMatch[5] || ""
      : "";
    const answer = toHtml(raw);
    if (answer.length < 12) continue;
    faqs.push({ question, answer });
  }
  return faqs;
}

const files = walk(path.join(root, "components", "sections"));
const byFile = new Map();
for (const file of files) {
  const faqs = extract(fs.readFileSync(file, "utf8"));
  if (faqs.length) byFile.set(file.replace(/\\/g, "/"), faqs);
}

const pages = walk(path.join(root, "app")).filter((file) => file.endsWith(`${path.sep}page.tsx`) && !file.includes(`${path.sep}admin${path.sep}`));
const catalog = {};
for (const page of pages) {
  const source = fs.readFileSync(page, "utf8");
  const rel = path.relative(path.join(root, "app"), page).replace(/\\/g, "/");
  const route = rel === "page.tsx" ? "/" : `/${rel.replace(/\/page\.tsx$/, "")}`;
  const imports = [...source.matchAll(/@\/components\/sections\/([^"']+)/g)].map((item) =>
    path.join(root, "components", "sections", item[1]).replace(/\\/g, "/"),
  );
  const faqs = [];
  const seen = new Set();
  for (const imported of imports) {
    const key = imported.endsWith(".tsx") ? imported : `${imported}.tsx`;
    const items = byFile.get(key) || byFile.get(imported);
    if (!items) continue;
    for (const faq of items) {
      if (seen.has(faq.question)) continue;
      seen.add(faq.question);
      faqs.push(faq);
    }
  }
  if (faqs.length) catalog[route] = faqs;
}

function addFaqs(route, items) {
  if (!items?.length) return;
  const current = catalog[route] || [];
  const seen = new Set(current.map((item) => item.question));
  for (const item of items) {
    if (!item.question || !item.answer || seen.has(item.question)) continue;
    seen.add(item.question);
    current.push(item);
  }
  if (current.length) catalog[route] = current;
}

function fromItems(items) {
  return (items || [])
    .map((item) => ({
      question: String(item.question || item.q || "").trim(),
      answer: toHtml(String(item.answer || item.a || "")),
    }))
    .filter((item) => item.question && item.answer.length >= 12);
}

for (const file of files) {
  const normalized = file.replace(/\\/g, "/");
  const match = normalized.match(/components\/sections\/([^/]+)\//);
  if (!match || match[1] === "Home") continue;
  addFaqs(`/${match[1]}`, byFile.get(normalized));
}

const site = JSON.parse(fs.readFileSync(path.join(root, "data", "site.json"), "utf8"));
addFaqs("/", fromItems([...(site.faq?.leftFaqs || []), ...(site.faq?.rightFaqs || [])]));
addFaqs("/book-appointment", fromItems(site.bookAppointmentPage?.faq?.items));
addFaqs("/success-stories", fromItems(site.successStoriesPage?.faq?.items));
addFaqs("/ivf-stories", fromItems(site.ivfStoriesPage?.faq?.items));
addFaqs("/ivf-consultation-online", fromItems(site.onlineConsultationPage?.faq?.items));
const ivfFaqItems = (site.ivfFaqsPage?.sections || []).flatMap((section) => section.items || []);
addFaqs("/ivf-faqs", fromItems(ivfFaqItems));
addFaqs("/comprehensive-ivf-faqs", fromItems(ivfFaqItems));
addFaqs("/ivf-cost-insurance-financing", catalog["/ivf-cost-emi"]);

const out = path.join(root, "data", "staticPageFaqs.json");
fs.writeFileSync(out, JSON.stringify(catalog));
console.log(Object.keys(catalog).length, "pages", Object.values(catalog).reduce((n, list) => n + list.length, 0), "faqs");
