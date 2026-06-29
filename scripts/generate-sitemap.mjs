// Generates sitemap.xml covering every static page so Google can crawl the full catalog.
// Run after each data update: `node scripts/generate-sitemap.mjs`
import { readFileSync, writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SITE = process.env.SITE_URL || "https://yourdomain.com";

const plants = JSON.parse(
  readFileSync(join(__dirname, "../data/plants.json"), "utf8")
);

const urls = [];
urls.push(`${SITE}/`);
urls.push(`${SITE}/find`);
for (const pet of ["cats", "dogs"]) urls.push(`${SITE}/toxic-to/${pet}`);
for (const p of plants) urls.push(`${SITE}/plants/${p.slug}`);

// All comparison pairs
for (let i = 0; i < plants.length; i++) {
  for (let j = i + 1; j < plants.length; j++) {
    const pair = [plants[i].slug, plants[j].slug].sort().join("-vs-");
    urls.push(`${SITE}/compare/${pair}`);
  }
}

const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls
    .map((u) => `  <url><loc>${u}</loc></url>`)
    .join("\n") +
  `\n</urlset>\n`;

writeFileSync(join(__dirname, "../public/sitemap.xml"), xml);
console.log(`Wrote sitemap with ${urls.length} URLs`);
