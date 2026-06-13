/**
 * Rendert die Vorher/Nachher-SVG-Vorlagen als optimierte, progressive
 * JPG-Dateien (800×1000, mozjpeg) für den Before/After-Slider.
 *
 * Aufruf: node scripts/generate-before-after-jpgs.mjs
 *
 * Beim Wechsel auf echte Fotos: einfach die .jpg-Dateien in
 * public/images/before-after/ ersetzen (gleiches 4:5-Format empfohlen).
 */
import { readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const dir = path.resolve("public/images/before-after");
const files = (await readdir(dir)).filter((f) => f.endsWith(".svg"));

for (const file of files) {
  const target = path.join(dir, file.replace(/\.svg$/, ".jpg"));
  await sharp(path.join(dir, file), { density: 144 })
    .resize(800, 1000, { fit: "cover" })
    .jpeg({ quality: 78, progressive: true, mozjpeg: true })
    .toFile(target);
  console.log(`✓ ${path.basename(target)}`);
}
