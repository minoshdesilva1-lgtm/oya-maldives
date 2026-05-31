// One-shot asset pipeline for OYA Maldives.
// Copies the raw uploaded screenshots, crops the Instagram UI chrome
// (side arrows + bottom pagination dots), and emits optimized .webp + .jpg.
// Also recreates a blurred/darkened fixed backdrop. Run: node scripts/process-images.mjs
import sharp from "sharp";
import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";

const SRC = path.resolve(process.cwd(), "..");
const OUT = path.resolve(process.cwd(), "public/images");
if (!existsSync(OUT)) mkdirSync(OUT, { recursive: true });

// Uniform inset (in source px) to strip the IG chrome. These shots are ~600x815
// phone captures: side arrows hug the vertical-center edges, dots sit at the
// bottom-center. Cropping these insets removes them while keeping the subject.
const CHROME = { top: 14, bottom: 52, left: 52, right: 52 };

// raw file -> semantic name (per BRIEF section 3)
const PHOTOS = [
  ["Screenshot 2026-05-30 204119.png", "exterior-sign"],
  ["Screenshot 2026-05-30 204140.png", "signage-bougainvillea"],
  ["Screenshot 2026-05-30 204151.png", "terrace-lounge"],
  ["Screenshot 2026-05-30 204202.png", "palm-detail"],
  ["Screenshot 2026-05-30 204211.png", "surf-break"],
  ["Screenshot 2026-05-30 204245.png", "room-cane-warm"],
  ["Screenshot 2026-05-30 204252.png", "room-clean"],
  ["Screenshot 2026-05-30 204313.png", "common-pingpong"],
  ["Screenshot 2026-05-30 204329.png", "restaurant-burger"],
];

async function processPhoto(file, name) {
  const src = path.join(SRC, file);
  const meta = await sharp(src).metadata();
  const left = CHROME.left;
  const top = CHROME.top;
  const width = meta.width - CHROME.left - CHROME.right;
  const height = meta.height - CHROME.top - CHROME.bottom;
  const base = sharp(src).extract({ left, top, width, height });

  await base
    .clone()
    .webp({ quality: 84 })
    .toFile(path.join(OUT, `${name}.webp`));
  await base
    .clone()
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(path.join(OUT, `${name}.jpg`));
  console.log(`✓ ${name}  (${width}x${height})`);
}

async function processEmblem() {
  // The supplied 1080x1080 brand emblem is clean — no chrome to strip.
  const src = path.join(SRC, "464069959_903977344499729_4918800351698523614_n.jpg");
  await sharp(src).resize(512, 512).webp({ quality: 90 }).toFile(path.join(OUT, "oya-emblem.webp"));
  await sharp(src).resize(512, 512).jpeg({ quality: 90, mozjpeg: true }).toFile(path.join(OUT, "oya-emblem.jpg"));
  console.log("✓ oya-emblem");
}

async function processBackdrop() {
  // Warm, dusky, heavily-blurred tropical plate for the fixed FloatingCard backdrop.
  const src = path.join(SRC, "Screenshot 2026-05-30 204202.png"); // palm-detail (warm)
  await sharp(src)
    .resize(1100)
    .modulate({ brightness: 0.64, saturation: 1.05 })
    .blur(22)
    .webp({ quality: 70 })
    .toFile(path.join(OUT, "backdrop.webp"));
  console.log("✓ backdrop");
}

const run = async () => {
  for (const [file, name] of PHOTOS) await processPhoto(file, name);
  await processEmblem();
  await processBackdrop();
  console.log("\nAll assets written to public/images");
};
run().catch((e) => {
  console.error(e);
  process.exit(1);
});
