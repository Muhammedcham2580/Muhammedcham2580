// Prepares the classroom photos for the website: CROP ONLY.
// No filters, no blur, no colour changes — the photos stay exactly as taken.
// Originals are kept untouched in /photos-original; results go to /public/classroom.
// Run: node scripts/prepare-photos.mjs
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const SRC = "photos-original";
const OUT = "public/classroom";
mkdirSync(OUT, { recursive: true });

// Crop as fractions of the original: l = left, t = top, w = width, h = height.
// Cuts away bare walls and clutter; photo-07 crop removes the mattress on the left.
const CROPS = {
  "photo-01.jpg": { l: 0, t: 0.24, w: 1, h: 0.76 },
  "photo-02.jpg": { l: 0, t: 0.16, w: 1, h: 0.84 },
  "photo-03.jpg": { l: 0, t: 0.2, w: 1, h: 0.8 },
  "photo-04.jpg": { l: 0, t: 0.2, w: 0.86, h: 0.8 },
  "photo-05.jpg": { l: 0, t: 0.24, w: 1, h: 0.76 },
  "photo-07.jpg": { l: 0.2, t: 0.1, w: 0.8, h: 0.9 },
  "photo-08.jpg": { l: 0, t: 0, w: 1, h: 1 },
  "photo-10.jpg": { l: 0, t: 0.18, w: 1, h: 0.82 },
};

for (const [file, c] of Object.entries(CROPS)) {
  const img = sharp(join(SRC, file)).rotate();
  const { width, height } = await img.metadata();
  await img
    .extract({
      left: Math.round(c.l * width),
      top: Math.round(c.t * height),
      width: Math.round(c.w * width),
      height: Math.round(c.h * height),
    })
    .jpeg({ quality: 92, mozjpeg: true })
    .toFile(join(OUT, file));
  console.log("cropped", file);
}
