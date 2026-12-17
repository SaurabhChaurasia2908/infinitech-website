/**
 * One-shot splitter: partitions globals.scss into shared + page stylesheets
 * so each route only downloads the CSS it needs.
 */
import fs from "node:fs";
import path from "node:path";

const SRC = path.resolve("src/app/globals.scss");
const OUT_DIR = path.resolve("src/styles");

const PREFIX_BUCKETS = [
  { bucket: "about", prefixes: ["about-", "journey-", "founder-", "vision-", "mission-", "trainers-", "tech-skills-", "launchpad-", "learning-"] },
  { bucket: "placement", prefixes: ["placement-", "placed-", "companies-marquee"] },
  { bucket: "course", prefixes: ["course-", "curriculum-", "audience-", "who-can-", "enroll-"] },
  { bucket: "blog", prefixes: ["blog-", "article-"] },
  { bucket: "contact", prefixes: ["contact-"] },
  { bucket: "meet-jigar", prefixes: ["meet-jigar-", "jigar-"] },
  {
    bucket: "home",
    prefixes: [
      "hero-",
      "hire-",
      "programme",
      "empower-",
      "why-",
      "batch-",
      "support-",
      "testimonial",
      "resources-",
      "training-",
      "who-is-",
      "faq-",
      "home-",
      "stats-",
      "logo-marquee",
      "marquee-",
      "start-it",
      "internship",
      "career-",
      "guide-",
      "it-guide",
      "solutions-",
      "solution-",
    ],
  },
];

const SHARED_PREFIXES = [
  "site-",
  "page-gutter",
  "demo-btn",
  "explore-btn",
  "poppins",
  "lenis",
  "scroll-",
  "reveal-",
  "whatsapp",
  "nav-home",
  "nav-link",
  "google-rating",
  "sr-only",
  // Reused across home + about (and similar)
  "faq-",
  "hire-title",
  "companies-",
  "partner-",
  "resources-",
  "about-stat",
  "audience-",
  "legal-",
  "privacy-",
  "terms-",
  "thank",
  "not-found",
  "error-",
];

function bucketForClassName(name) {
  for (const prefix of SHARED_PREFIXES) {
    if (name === prefix || name.startsWith(prefix)) return "shared";
  }

  for (const { bucket, prefixes } of PREFIX_BUCKETS) {
    for (const prefix of prefixes) {
      if (name === prefix || name.startsWith(prefix)) return bucket;
    }
  }

  return "shared";
}

function classifySelector(selector) {
  const cleaned = selector.replace(/\/\*[\s\S]*?\*\//g, " ").trim();
  if (!cleaned) return ["shared"];

  // @ rules that aren't media handled by caller
  if (cleaned.startsWith("@")) return ["shared"];

  const classNames = Array.from(
    cleaned.matchAll(/\.([a-zA-Z_][\w-]*)/g),
    (match) => match[1],
  );
  if (!classNames.length) return ["shared"];

  const buckets = new Set(classNames.map(bucketForClassName));
  // Cross-page selector lists are copied into each page bundle so shared
  // CSS does not ship every page's rules on first paint.
  if (buckets.has("shared") && buckets.size === 1) return ["shared"];
  buckets.delete("shared");
  if (!buckets.size) return ["shared"];
  return Array.from(buckets);
}

function splitTopLevel(scss) {
  const chunks = [];
  let i = 0;
  const n = scss.length;

  while (i < n) {
    // skip whitespace
    while (i < n && /\s/.test(scss[i])) i++;
    if (i >= n) break;

    // comments as standalone prelude
    if (scss.startsWith("/*", i)) {
      const end = scss.indexOf("*/", i + 2);
      const endIdx = end === -1 ? n : end + 2;
      chunks.push({ type: "comment", text: scss.slice(i, endIdx) });
      i = endIdx;
      continue;
    }

    // @tailwind / @import / other at-rules without blocks (or with)
    if (scss[i] === "@") {
      const start = i;
      // find end: either ; or { ... }
      let j = i;
      let inStr = null;
      while (j < n) {
        const c = scss[j];
        if (inStr) {
          if (c === inStr && scss[j - 1] !== "\\") inStr = null;
          j++;
          continue;
        }
        if (c === '"' || c === "'") {
          inStr = c;
          j++;
          continue;
        }
        if (c === "{") break;
        if (c === ";") {
          j++;
          chunks.push({ type: "atrule-simple", text: scss.slice(start, j) });
          i = j;
          break;
        }
        j++;
      }
      if (i === start && j < n && scss[j] === "{") {
        // block at-rule
        let depth = 0;
        let k = j;
        while (k < n) {
          const c = scss[k];
          if (!inStr) {
            if (c === '"' || c === "'") {
              inStr = c;
            } else if (c === "{") depth++;
            else if (c === "}") {
              depth--;
              if (depth === 0) {
                k++;
                break;
              }
            }
          } else if (c === inStr && scss[k - 1] !== "\\") {
            inStr = null;
          }
          k++;
        }
        const text = scss.slice(start, k);
        const headerEnd = text.indexOf("{");
        const header = text.slice(0, headerEnd).trim();
        const body = text.slice(headerEnd + 1, text.lastIndexOf("}"));
        chunks.push({ type: "atrule-block", header, body, text });
        i = k;
      }
      continue;
    }

    // normal rule
    const start = i;
    let j = i;
    let inStr = null;
    while (j < n) {
      const c = scss[j];
      if (inStr) {
        if (c === inStr && scss[j - 1] !== "\\") inStr = null;
        j++;
        continue;
      }
      if (c === '"' || c === "'") {
        inStr = c;
        j++;
        continue;
      }
      if (c === "{") break;
      j++;
    }
    if (j >= n) {
      chunks.push({ type: "raw", text: scss.slice(start) });
      break;
    }
    const selector = scss.slice(start, j).trim();
    let depth = 0;
    let k = j;
    inStr = null;
    while (k < n) {
      const c = scss[k];
      if (!inStr) {
        if (c === '"' || c === "'") inStr = c;
        else if (c === "{") depth++;
        else if (c === "}") {
          depth--;
          if (depth === 0) {
            k++;
            break;
          }
        }
      } else if (c === inStr && scss[k - 1] !== "\\") {
        inStr = null;
      }
      k++;
    }
    chunks.push({
      type: "rule",
      selector,
      text: scss.slice(start, k),
      buckets: classifySelector(selector),
    });
    i = k;
  }

  return chunks;
}

function partitionMediaBody(body) {
  const inner = splitTopLevel(body);
  const byBucket = new Map();
  const ensure = (b) => {
    if (!byBucket.has(b)) byBucket.set(b, []);
    return byBucket.get(b);
  };

  for (const chunk of inner) {
    if (chunk.type === "rule") {
      for (const bucket of chunk.buckets) {
        ensure(bucket).push(chunk.text);
      }
    } else if (chunk.type === "comment" || chunk.type === "raw") {
      ensure("shared").push(chunk.text);
    } else if (chunk.type === "atrule-simple") {
      ensure("shared").push(chunk.text);
    } else if (chunk.type === "atrule-block") {
      // nested media — keep in shared to avoid complexity
      ensure("shared").push(chunk.text);
    }
  }
  return byBucket;
}

const scss = fs.readFileSync(SRC, "utf8");
const chunks = splitTopLevel(scss);

const buckets = {
  shared: [],
  home: [],
  about: [],
  placement: [],
  course: [],
  blog: [],
  contact: [],
  "meet-jigar": [],
};

for (const chunk of chunks) {
  if (chunk.type === "atrule-simple") {
    // @tailwind stays in globals entry only — skip into shared file via marker
    buckets.shared.push(chunk.text);
    continue;
  }
  if (chunk.type === "comment" || chunk.type === "raw") {
    buckets.shared.push(chunk.text);
    continue;
  }
  if (chunk.type === "rule") {
    for (const bucket of chunk.buckets) {
      buckets[bucket].push(chunk.text);
    }
    continue;
  }
  if (chunk.type === "atrule-block") {
    const header = chunk.header;
    if (header.startsWith("@media") || header.startsWith("@supports")) {
      const parts = partitionMediaBody(chunk.body);
      for (const [bucket, rules] of parts) {
        if (!rules.length) continue;
        const target = buckets[bucket] ? bucket : "shared";
        buckets[target].push(`${header} {\n${rules.join("\n")}\n}`);
      }
    } else if (header.startsWith("@keyframes") || header.startsWith("@font-face")) {
      buckets.shared.push(chunk.text);
    } else {
      buckets.shared.push(chunk.text);
    }
  }
}

fs.mkdirSync(OUT_DIR, { recursive: true });

const banner = (name) =>
  `/* Auto-split from globals.scss — ${name}. Do not edit globals for these selectors. */\n\n`;

for (const [name, rules] of Object.entries(buckets)) {
  if (name === "shared") continue;
  const file = path.join(OUT_DIR, `${name}.scss`);
  fs.writeFileSync(file, banner(name) + rules.join("\n\n") + "\n");
  console.log(name, rules.length, "blocks →", path.relative(process.cwd(), file));
}

const sharedFile = path.join(OUT_DIR, "shared.scss");
// Drop @tailwind from shared — they stay in globals entry
const sharedBody = buckets.shared
  .filter((block) => !/^\s*@tailwind\b/.test(block))
  .join("\n\n");
fs.writeFileSync(sharedFile, banner("shared") + sharedBody + "\n");
console.log("shared", buckets.shared.length, "blocks");

// Rewrite globals.scss as thin entry
const entry = `@tailwind base;
@tailwind components;
@tailwind utilities;

@import "../styles/shared.scss";
`;
fs.writeFileSync(SRC, entry);
console.log("rewrote", path.relative(process.cwd(), SRC));
