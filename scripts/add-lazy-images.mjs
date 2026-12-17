import fs from "node:fs";

const files = [
  "src/components/about/AboutLaunchpad.tsx",
  "src/components/about/AboutTrainers.tsx",
  "src/components/about/AboutLearning.tsx",
  "src/components/about/AboutFounder.tsx",
  "src/components/about/AboutPlacements.tsx",
  "src/components/about/AboutVisionMission.tsx",
  "src/components/blog/BlogArticles.tsx",
  "src/components/placement/PlacementStudents.tsx",
  "src/components/meet-jigar/MeetJigarHero.tsx",
  "src/components/meet-jigar/MeetJigarVision.tsx",
];

for (const file of files) {
  if (!fs.existsSync(file)) {
    console.log("skip missing", file);
    continue;
  }
  let source = fs.readFileSync(file, "utf8");
  const before = source;
  source = source.replace(/<img\b([^>]*?)\s*\/?>/g, (match, attrs) => {
    if (/\bloading=/.test(attrs)) return match;
    if (/\bfetchPriority=["']high["']/.test(attrs)) return match;

    const trimmed = attrs.replace(/\s*$/, "");
    const extras = [];
    if (!/\bdecoding=/.test(trimmed)) extras.push('decoding="async"');
    if (!/\bfetchPriority=/.test(trimmed)) extras.push('fetchPriority="low"');
    extras.push('loading="lazy"');

    return `<img${trimmed} ${extras.join(" ")} />`;
  });
  if (source !== before) {
    fs.writeFileSync(file, source);
    console.log("updated", file);
  } else {
    console.log("no change", file);
  }
}
