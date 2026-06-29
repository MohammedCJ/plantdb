import plants from "../data/plants.json";

export function getAllPlants() {
  return plants;
}

export function getPlantBySlug(slug) {
  return plants.find((p) => p.slug === slug) || null;
}

export function getAllSlugs() {
  return plants.map((p) => p.slug);
}

// Pet-safety filtering — the highest-value search surface
export function getPlantsSafeFor(pet) {
  return plants.filter((p) => p.petSafe === true);
}

export function getPlantsToxicTo(pet) {
  return plants.filter((p) => Array.isArray(p.toxicTo) && p.toxicTo.includes(pet));
}

export const PETS = ["cats", "dogs"];

// Generate every valid comparison pair (order-normalized, no duplicates)
export function getAllComparisonPairs() {
  const pairs = [];
  for (let i = 0; i < plants.length; i++) {
    for (let j = i + 1; j < plants.length; j++) {
      pairs.push([plants[i].slug, plants[j].slug].sort());
    }
  }
  return pairs;
}

export function getComparisonPair(pairSlug) {
  const parts = pairSlug.split("-vs-");
  if (parts.length !== 2) return null;
  const a = getPlantBySlug(parts[0]);
  const b = getPlantBySlug(parts[1]);
  if (!a || !b) return null;
  return [a, b];
}

// Related plants: same family or same difficulty, for internal linking
export function getRelatedPlants(plant, limit = 4) {
  return plants
    .filter((p) => p.slug !== plant.slug)
    .filter((p) => p.family === plant.family || p.difficulty === plant.difficulty)
    .slice(0, limit);
}

// Attribute pages: low light, easy care, etc.
export function getPlantsByAttribute(predicate) {
  return plants.filter(predicate);
}
