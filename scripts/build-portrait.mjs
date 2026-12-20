/**
 * Makes the ink map of the portrait sketch, and the photo for the About sheet.
 *
 * The source is a blue ink drawing on light graph paper. The ink map is a
 * white image whose alpha channel is the amount of ink: opaque where there is
 * ink, transparent where there is paper. The site uses it as a mask, so the
 * portrait takes the ink colour of the active theme.
 *
 * Run: node scripts/build-portrait.mjs
 * Run with a new photo: PHOTO=/path/to/photo.png node scripts/build-portrait.mjs
 */
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const source = path.join(root, 'assets', 'profile-photo.png');
const outDir = path.join(root, 'public', 'portrait');

const WIDTH = 760;
const HEIGHT = 950;
/** The About sheet shows the photo at about 264 px. This width is enough for a dense screen. */
const PHOTO_WIDTH = 640;

/** Paper is brighter than this, so it becomes fully transparent. */
const PAPER = Number(process.env.PAPER ?? 208);
/** Ink is darker than this, so it becomes fully opaque. */
const INK = Number(process.env.INK ?? 70);

await mkdir(outDir, { recursive: true });

const { data, info } = await sharp(source)
    .resize(WIDTH, HEIGHT, { fit: 'cover', position: 'top' })
    .greyscale()
    .raw()
    .toBuffer({ resolveWithObject: true });

const ink = Buffer.alloc(info.width * info.height);
for (let i = 0; i < ink.length; i += 1) {
    const amount = (PAPER - data[i * info.channels]) / (PAPER - INK);
    const clamped = Math.min(1, Math.max(0, amount));
    // A soft curve keeps the light hatching but drops the paper grid.
    ink[i] = Math.round(255 * clamped ** 0.85);
}

// White pixels whose alpha is the amount of ink. A CSS mask and a canvas can
// both read this without special modes.
const rgba = Buffer.alloc(info.width * info.height * 4, 255);
for (let i = 0; i < ink.length; i += 1) {
    rgba[i * 4 + 3] = ink[i];
}

await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } })
    .webp({ quality: 60, alphaQuality: 72, effort: 6 })
    .toFile(path.join(outDir, 'ink.webp'));

// A plain copy of the sketch, for browsers without JavaScript and for sharing.
await sharp(source)
    .resize(WIDTH, HEIGHT, { fit: 'cover', position: 'top' })
    .webp({ quality: 78 })
    .toFile(path.join(outDir, 'sketch.webp'));

// The photo for the About sheet. The source photo is not in the repository.
// To make the photo again, give the path of the source in PHOTO.
if (process.env.PHOTO) {
    const photo = await sharp(process.env.PHOTO)
        .resize({ width: PHOTO_WIDTH, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(path.join(outDir, 'photo.webp'));
    console.log('photo', photo.width, 'x', photo.height, Math.round(photo.size / 1024), 'KB');
}

const stats = await sharp(source).greyscale().stats();
console.log('source grey: min', stats.channels[0].min, 'max', stats.channels[0].max, 'mean', Math.round(stats.channels[0].mean));
console.log('paper', PAPER, 'ink', INK);
