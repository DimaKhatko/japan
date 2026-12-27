// Downloads the stock photos of places from Unsplash (dev-only, run by hand, needs internet):
//   node scripts/stock-photos.mjs
//   node scripts/images.mjs
// then commit src/assets/japan. Files that already exist are skipped. Every photo is under the
// free Unsplash License (checked on its page on 26.12.2026); the same list with places and
// authors is in src/assets/japan/PHOTO-CREDITS.md.
import { existsSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src/assets/japan");

/** [file name, image on images.unsplash.com, download width] */
const PHOTOS = [
  ["photo-loc-asakusa", "photo-1763774978899-74480eee6ff9", 1600],
  ["photo-loc-asakusa-tall", "photo-1762996737524-886359f1dabb", 1200],
  ["photo-loc-kiyomizu", "photo-1652613132664-244eeb2b94f8", 2000],
  ["photo-loc-gion", "photo-1597730763269-c49ab9f9db0f", 2000],
  ["photo-loc-akihabara", "photo-1561172317-5427a31ef91e", 2000],
  ["photo-loc-ginza", "photo-1706596416486-8d400cc14a8a", 1600],
  ["photo-loc-ginza-tall", "photo-1696323753995-14f8faa8a7b4", 1200],
  ["photo-loc-disneyland", "photo-1565839751802-33cd9264527c", 1600],
  ["photo-loc-disneyland-tall", "photo-1694733761493-cb5943470a15", 1200],
  ["photo-loc-kawaguchiko", "photo-1618278942403-e973260cc425", 1600],
  ["photo-loc-kawaguchiko-tall", "photo-1678599057097-384de54cec64", 1200],
  ["photo-loc-oshino", "photo-1742223964139-0a0a309fb5ed", 1600],
  ["photo-loc-meiji", "photo-1758557901510-d9091ddd9ea6", 1600],
  ["photo-loc-shibuya", "photo-1695011046703-90e1f9f3ba85", 1600],
  ["photo-loc-shibuya-night", "photo-1704026438409-b563e1abab55", 2400],
  ["photo-loc-shibuya-day", "photo-1785735139023-d031c20f2b68", 2400],
  ["photo-loc-dotonbori", "photo-1713925104997-2786602b1313", 2400],
  ["photo-loc-dotonbori-dusk", "photo-1759466753039-dd60aba1d9ac", 2400],
  ["photo-loc-shibuya-sky", "photo-1595089025834-fe08af8840f9", 1600],
  ["photo-loc-todaiji", "photo-1700843788786-ca0b7a5cf373", 1600],
  ["photo-loc-nara-deer", "photo-1584957076812-00c2c80d1f8b", 1200],
  ["photo-loc-osaka", "photo-1628925217319-61e69f7a8361", 1600],
  ["photo-loc-daigoji", "photo-1558870832-c8db4b5b47d1", 1200],
  ["photo-loc-ginkakuji", "photo-1698543363071-ee107f04fcfb", 1600],
  ["photo-loc-otagi", "photo-1705056133251-7cb931baa05f", 1600],
  ["photo-loc-otagi-tall", "photo-1705056132819-e26539cd0ca8", 1200],
  ["photo-loc-tea", "photo-1571391034628-2a2261e8273f", 1600],
  ["photo-loc-tea-tall", "photo-1759933164283-ab161f34bd02", 1200],
];

let failed = 0;
for (const [name, id, width] of PHOTOS) {
  const file = path.join(dir, `${name}.webp`);
  if (existsSync(file)) continue;
  const response = await fetch(
    `https://images.unsplash.com/${id}?w=${width}&q=85&fm=webp&fit=max`,
  ).catch((error) => ({ ok: false, status: error.message }));
  if (!response.ok) {
    failed += 1;
    console.error(`${name}: ${response.status}`);
    continue;
  }
  writeFileSync(file, Buffer.from(await response.arrayBuffer()));
  console.log(`${name}.webp`);
}
console.log(failed ? `${failed} photo(s) not downloaded` : "All stock photos are in place");
process.exitCode = failed ? 1 : 0;
