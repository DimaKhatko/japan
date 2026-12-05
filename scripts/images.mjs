// Generates the image files the page ships (dev-only, not part of the build). Run it by
// hand after adding or replacing a photo, then commit the outputs:
//   node scripts/images.mjs
//
// Photos (src/assets/japan/photo-*.webp) are the sources and are never imported: only
// their width variants are bundled, written to
// src/assets/japan/responsive/<name>-<width>w.webp and read by src/lib/responsive.ts.
// Widths larger than the source are clamped to the source width (never upscaled).
// Their sizes go to src/assets/japan/responsive/dimensions.json (width/height attributes).
//
// Re-running is idempotent.
import { mkdirSync, readdirSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = "src/assets/japan/responsive";

/** Photos: width variants (max rendered width ×2 for retina is at most ~1150 px). */
const PHOTO_JOBS = [{ from: "src/assets/japan", match: /^photo-[a-z0-9-]+\.webp$/ }];
const WIDTHS = [480, 800, 1200];
const PHOTO_QUALITY = 72;
/** Each delivered file stays under this; busy photos step their quality down to fit. */
const MAX_BYTES = 150 * 1024;
const MIN_QUALITY = 56;

const kib = (bytes) => `${(bytes / 1024).toFixed(0)} KiB`;
let total = 0;
/** name -> [width, height] of its largest variant (its intrinsic size for <img width/height>). */
const dimensions = {};

mkdirSync(path.join(root, OUT), { recursive: true });
for (const job of PHOTO_JOBS) {
  const fromDir = path.join(root, job.from);
  for (const file of readdirSync(fromDir)
    .filter((f) => job.match.test(f))
    .sort()) {
    const src = path.join(fromDir, file);
    const base = file.replace(/\.webp$/, "");
    const meta = await sharp(src).metadata();
    const widths = [...new Set(WIDTHS.map((w) => Math.min(w, meta.width)))];
    for (const target of widths) {
      // Step the quality down to fit MAX_BYTES; below MIN_QUALITY, narrow the file instead.
      let width = target;
      let quality = PHOTO_QUALITY;
      let out;
      for (;;) {
        out = path.join(root, OUT, `${base}-${width}w.webp`);
        await sharp(src).resize({ width }).webp({ quality, effort: 6 }).toFile(out);
        if (statSync(out).size <= MAX_BYTES) break;
        unlinkSync(out);
        if (quality - 4 >= MIN_QUALITY) quality -= 4;
        else [width, quality] = [width - 100, PHOTO_QUALITY - 8];
      }
      total += statSync(out).size;
      const { height } = await sharp(out).metadata();
      dimensions[base] = [width, height];
      console.log(
        `${path.relative(root, out)}  ${width}×${height}  q${quality}  ${kib(statSync(out).size)}`,
      );
    }
  }
}

// Read by src/lib/responsive.ts: every <img> gets the real intrinsic size, so the box the
// browser reserves before the photo loads has the photo's aspect ratio (no layout shift).
writeFileSync(
  path.join(root, OUT, "dimensions.json"),
  JSON.stringify(Object.fromEntries(Object.entries(dimensions).sort()), null, 2) + "\n",
);

console.log(`total ${kib(total)}`);
