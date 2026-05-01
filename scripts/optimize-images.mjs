import sharp from "sharp";
import { readdir, stat } from "node:fs/promises";
import { join, parse } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const PUBLIC_DIR = join(__dirname, "..", "public");

const TARGETS = [
  { name: "Perfil", maxWidth: 640, quality: 82 },
  { name: "HackatonAPP", maxWidth: 1200, quality: 78 },
  { name: "MoneyTackerAPP", maxWidth: 1200, quality: 78 },
  { name: "eCOHUELLA", maxWidth: 1200, quality: 78 },
  { name: "Hackaton desktop", maxWidth: 1200, quality: 78 },
  { name: "Hackaton", maxWidth: 1200, quality: 78 },
  { name: "Screenshot_1", maxWidth: 1200, quality: 78 },
  { name: "Screenshot_2", maxWidth: 1200, quality: 78 },
  { name: "ProyectoHibridotatto", maxWidth: 1200, quality: 78 },
  { name: "Sistemcity", maxWidth: 1200, quality: 78 },
  { name: "ProyectoSimpons", maxWidth: 1200, quality: 78 },
  { name: "AppPingpong", maxWidth: 1200, quality: 78 },
  { name: "AnteriorPortafilio", maxWidth: 1200, quality: 78 },
];

const formatBytes = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

async function findSourceFile(name) {
  const entries = await readdir(PUBLIC_DIR);
  return entries.find((entry) => {
    const parsed = parse(entry);
    return (
      parsed.name === name &&
      [".png", ".jpg", ".jpeg"].includes(parsed.ext.toLowerCase())
    );
  });
}

let totalBefore = 0;
let totalAfter = 0;
let processed = 0;
let skipped = 0;

for (const target of TARGETS) {
  const sourceFile = await findSourceFile(target.name);
  if (!sourceFile) {
    console.warn(`  skip: no source for ${target.name}`);
    skipped++;
    continue;
  }

  const sourcePath = join(PUBLIC_DIR, sourceFile);
  const outputPath = join(PUBLIC_DIR, `${target.name}.webp`);

  const beforeStat = await stat(sourcePath);

  await sharp(sourcePath)
    .resize({ width: target.maxWidth, withoutEnlargement: true })
    .webp({ quality: target.quality, effort: 5 })
    .toFile(outputPath);

  const afterStat = await stat(outputPath);
  const reduction = ((1 - afterStat.size / beforeStat.size) * 100).toFixed(1);

  console.log(
    `  ${sourceFile.padEnd(28)} ${formatBytes(beforeStat.size).padStart(10)} -> ${formatBytes(afterStat.size).padStart(10)}  (-${reduction}%)`
  );

  totalBefore += beforeStat.size;
  totalAfter += afterStat.size;
  processed++;
}

const totalReduction = totalBefore
  ? ((1 - totalAfter / totalBefore) * 100).toFixed(1)
  : "0";

console.log("");
console.log(`Procesadas: ${processed} | omitidas: ${skipped}`);
console.log(`Total antes:  ${formatBytes(totalBefore)}`);
console.log(`Total despues:${formatBytes(totalAfter)}`);
console.log(`Reduccion:    ${totalReduction}%`);
