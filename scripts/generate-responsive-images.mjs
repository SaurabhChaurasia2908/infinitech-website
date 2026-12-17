import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve("public");

/** Hero / LCP-ish photos that phones currently download at desktop size. */
const TARGETS = [
  "images/HomePage/homepageBanner.webp",
  "images/HomePage/banner.webp",
  "images/HomePage/chooseInfinitectBanner.webp",
  "images/HomePage/EmpoweringFuture.webp",
  "images/HomePage/GuaranteeIntership.webp",
  "images/HomePage/priority.webp",
  "images/HomePage/ItGuide.webp",
  "images/Aboutus/abouUsBanner.webp",
  "images/Aboutus/learning.webp",
  "images/Aboutus/mentoring_session.webp",
  "images/Course/python/python-banner.webp",
  "images/Course/python/overview.webp",
  "images/Course/python/certification.webp",
  "images/Course/react/reactBanner.webp",
  "images/Course/angular/angularBanner.webp",
  "images/Course/advJs/advanceJsBanner.webp",
  "images/Course/aws/awsBanner.webp",
  "images/Course/node/nodeBanner.webp",
  "images/Course/ux/uxBanner.webp",
];

const WIDTHS = [480, 768];

function variantPath(filePath, width) {
  const ext = path.extname(filePath);
  const base = filePath.slice(0, -ext.length);
  return `${base}-${width}${ext}`;
}

async function processFile(relPath) {
  const abs = path.join(ROOT, relPath);
  if (!fs.existsSync(abs)) {
    console.warn("skip missing", relPath);
    return;
  }

  const meta = await sharp(abs).metadata();
  const sourceWidth = meta.width || 0;

  for (const width of WIDTHS) {
    if (sourceWidth && sourceWidth <= width) continue;
    const outRel = variantPath(relPath, width);
    const outAbs = path.join(ROOT, outRel);
    await sharp(abs)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 78, effort: 4 })
      .toFile(outAbs);
    const kb = (fs.statSync(outAbs).size / 1024).toFixed(1);
    console.log(`wrote ${outRel} (${kb} KB)`);
  }
}

for (const file of TARGETS) {
  await processFile(file);
}
