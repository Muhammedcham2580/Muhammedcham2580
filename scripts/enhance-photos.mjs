// Polishes the classroom photos for the website:
//  - auto-levels + local contrast (CLAHE) to brighten faces and shadows
//  - slightly brighter, livelier colours
//  - soft focus on the upper background (walls) so the eye goes to the children
//  - gentle cream fade at the edges
// Originals stay untouched in /photos-original; results go to /public/photos.
// Run: node scripts/enhance-photos.mjs [outDir]
import sharp from "sharp";
import { readdirSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const SRC = "photos-original";
const OUT = process.argv[2] || "public/photos";
mkdirSync(OUT, { recursive: true });

// Per-photo crop (fractions of the original): cut away bare walls, clutter and the mattress.
// l = left, t = top, w = width, h = height.
const CROPS = {
  "photo-01.jpg": { l: 0, t: 0.24, w: 1, h: 0.76 },
  "photo-02.jpg": { l: 0, t: 0.16, w: 1, h: 0.84 },
  "photo-03.jpg": { l: 0, t: 0.2, w: 1, h: 0.8 },
  "photo-04.jpg": { l: 0, t: 0.2, w: 0.86, h: 0.8 },
  "photo-05.jpg": { l: 0, t: 0.24, w: 1, h: 0.76 },
  "photo-07.jpg": { l: 0.2, t: 0.1, w: 0.8, h: 0.9 },   // removes the mattress on the left
  "photo-08.jpg": { l: 0, t: 0, w: 1, h: 1 },
  "photo-10.jpg": { l: 0, t: 0.18, w: 1, h: 0.82 },
};

// White where the background should be softened (top), fading to clear by ~30% height.
const topMask = (w, h) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff" stop-opacity="1"/>
      <stop offset="12%" stop-color="#fff" stop-opacity="0.7"/>
      <stop offset="30%" stop-color="#fff" stop-opacity="0"/>
    </linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
  </svg>`);

// Soft warm-cream glow at the edges.
const edgeFade = (w, h) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <defs><radialGradient id="v" cx="50%" cy="55%" r="78%">
      <stop offset="60%" stop-color="#fff6e5" stop-opacity="0"/>
      <stop offset="100%" stop-color="#fff6e5" stop-opacity="0.28"/>
    </radialGradient></defs>
    <rect width="100%" height="100%" fill="url(#v)"/>
  </svg>`);

// Only photos listed in CROPS are used (06 duplicate, 09 mattress and 11 are left out).
for (const file of readdirSync(SRC).filter((f) => f in CROPS)) {
  const orig = sharp(join(SRC, file)).rotate();
  const { width: ow, height: oh } = await orig.metadata();
  const c = CROPS[file] ?? { l: 0, t: 0, w: 1, h: 1 };
  const cropped = await orig
    .extract({ left: Math.round(c.l * ow), top: Math.round(c.t * oh), width: Math.round(c.w * ow), height: Math.round(c.h * oh) })
    .toBuffer();
  const base = sharp(cropped);
  const { width: w, height: h } = await base.metadata();

  const toned = await base
    .normalise({ lower: 0.5, upper: 99.5 })
    .clahe({ width: 160, height: 160, maxSlope: 2 })   // brighten faces/shadows locally
    .modulate({ brightness: 1.06, saturation: 1.12 })
    .sharpen({ sigma: 0.6 })
    .toBuffer();

  // Blurred copy, kept only in the upper (wall) area via the gradient mask.
  const softTop = await sharp(toned)
    .blur(3.5)
    .composite([{ input: topMask(w, h), blend: "dest-in" }])
    .png()
    .toBuffer();

  await sharp(toned)
    .composite([
      { input: softTop, blend: "over" },
      { input: edgeFade(w, h), blend: "over" },
    ])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(join(OUT, file));

  console.log("polished", file);
}
