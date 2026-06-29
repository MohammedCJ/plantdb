/**
 * DATA ENRICHMENT PIPELINE (scaffold)
 * -----------------------------------
 * This is the engine that scales you from 10 plants to thousands.
 * It is intentionally a scaffold: fill in the source calls for your environment.
 *
 * THE MOAT IS HERE. Clean, complete, VERIFIED data is what beats the blog-spam
 * incumbents and survives Google's quality updates. Do not cut corners on the
 * toxicity field — it must come from / be cross-checked against an authoritative
 * source (ASPCA), never guessed by a model.
 *
 * PIPELINE STAGES:
 *   1. SEED   — build the master species/cultivar list
 *   2. ENRICH — fill care attributes (LLM-assisted, then verified)
 *   3. VERIFY — cross-check toxicity against ASPCA; flag conflicts
 *   4. EMIT   — write validated rows into data/plants.json
 *
 * Run: node scripts/enrich.mjs
 */

import { readFileSync, writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA = join(__dirname, "../data/plants.json");

// The schema every plant row must satisfy before it's allowed into the dataset.
const REQUIRED_FIELDS = [
  "slug", "commonName", "scientificName", "family",
  "light", "lightDetail", "water", "waterDetail",
  "humidity", "tempMinC", "tempMaxC", "difficulty",
  "growthRate", "matureSize", "petSafe", "toxicTo",
  "toxicityDetail", "nativeRegion", "commonProblems",
  "propagation", "soil", "fertilizer",
];

// ---- STAGE 1: SEED -------------------------------------------------
// Build your master list of plants to cover. Sources to wire up:
//   - Wikipedia category dumps (List of houseplants)
//   - Plant wiki / horticultural DB exports
//   - ASPCA toxic & non-toxic plant lists (also doubles as Stage 3 source)
// Return: [{ commonName, scientificName }]
async function seed() {
  // TODO: replace with real source fetch/parse.
  // Target: 3,000–5,000 entities to start.
  return [];
}

// ---- STAGE 2: ENRICH -----------------------------------------------
// For each seed entity, produce the full schema. Use an LLM to normalize
// messy reference text into your structured fields, BUT:
//   - feed it real source text, don't let it invent from nothing
//   - keep temperature low, output strict JSON
//   - NEVER trust it for the toxicity verdict (that's Stage 3)
async function enrich(entity) {
  // Example LLM call shape (pseudo — wire to your provider):
  //
  // const prompt = `Given this reference text about ${entity.commonName},
  //   output ONLY JSON matching this schema: {...}. Do not include toxicity verdict.`;
  // const json = await callLLM(prompt, { temperature: 0.2, json: true });
  //
  // return { ...entity, ...json };
  return entity;
}

// ---- STAGE 3: VERIFY (the non-negotiable gate) ---------------------
// Cross-check pet safety against the authoritative ASPCA list.
// aspcaIndex: Map<normalizedScientificName, { toxicTo: [...], principle, detail }>
function verifyToxicity(row, aspcaIndex) {
  const key = normalize(row.scientificName);
  const ref = aspcaIndex.get(key);
  if (!ref) {
    // Unknown safety = do NOT publish a safety claim. Flag for manual review.
    return { ...row, _needsReview: "toxicity not found in ASPCA index" };
  }
  return {
    ...row,
    petSafe: ref.toxicTo.length === 0,
    toxicTo: ref.toxicTo,
    toxicPrinciple: ref.principle,
    toxicityDetail: ref.detail,
  };
}

function normalize(s) {
  return String(s).toLowerCase().trim().replace(/\s+/g, " ");
}

// ---- VALIDATION ----------------------------------------------------
function validate(row) {
  const missing = REQUIRED_FIELDS.filter((f) => row[f] === undefined || row[f] === null);
  if (missing.length) return `missing: ${missing.join(", ")}`;
  if (!row.slug.match(/^[a-z0-9-]+$/)) return "bad slug";
  if (row._needsReview) return row._needsReview;
  return null;
}

// ---- STAGE 4: EMIT -------------------------------------------------
async function main() {
  const existing = JSON.parse(readFileSync(DATA, "utf8"));
  const bySlug = new Map(existing.map((p) => [p.slug, p]));

  const seeds = await seed();
  const aspcaIndex = new Map(); // TODO: load ASPCA reference into this map

  let added = 0;
  let flagged = 0;
  for (const s of seeds) {
    let row = await enrich(s);
    row = verifyToxicity(row, aspcaIndex);
    const err = validate(row);
    if (err) {
      flagged++;
      console.warn(`SKIP ${s.commonName}: ${err}`);
      continue;
    }
    bySlug.set(row.slug, row);
    added++;
  }

  const out = [...bySlug.values()].sort((a, b) =>
    a.commonName.localeCompare(b.commonName)
  );
  writeFileSync(DATA, JSON.stringify(out, null, 2));
  console.log(`Done. ${out.length} total plants (${added} new, ${flagged} flagged).`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
