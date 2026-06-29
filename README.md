# PlantDex — Programmatic SEO Machine

A houseplant care + pet-safety database built as a programmatic SEO asset.
One dataset → thousands of static, indexable pages → display-ad revenue that
compounds as the catalog and domain authority grow.

**10 plants already generate 59 pages.** Scale the dataset and the page count
explodes combinatorially.

---

## Quick start

```bash
npm install
npm run dev          # local preview at localhost:3000
npm run sitemap      # regenerate public/sitemap.xml after data changes
npm run build        # static export to /out — deploy this anywhere
```

Set your domain before generating the sitemap:
```bash
SITE_URL="https://yourdomain.com" npm run sitemap
```

Deploy the `/out` folder to Vercel, Cloudflare Pages, or Netlify (all have free tiers
that handle thousands of static pages).

---

## What's here

```
data/plants.json          ← THE ASSET. 10 verified plants. This is your moat.
lib/plants.js             ← query layer (slugs, pairs, safety filters, related)
app/page.js               ← homepage
app/plants/[slug]/        ← individual plant pages (core page type)
app/toxic-to/[pet]/       ← pet-safety pages (highest search volume)
app/compare/[pair]/       ← pairwise comparisons (combinatorial surface)
app/find/                 ← interactive finder (dwell-time + linkbait asset)
scripts/enrich.mjs        ← data pipeline scaffold (scale to thousands)
scripts/generate-sitemap  ← sitemap for indexing
```

## Page types and why each exists

| Page type | Targets queries like | Count at N plants |
|-----------|---------------------|-------------------|
| Plant page | "monstera care", "is pothos toxic to cats" | N |
| Pet-safety | "plants toxic to cats", "cat safe plants" | 2 (huge volume each) |
| Comparison | "monstera vs pothos" | N(N−1)/2 |
| Finder tool | "pet safe low light plants" | 1 (interactive) |

The pet-safety pages are your fastest rankers — highest demand, thinnest real
competition. The comparison pages are near-infinite surface area. Cap comparisons
to sensible pairs (same family, or popular×popular) once N is large, or you'll
generate hundreds of thousands of low-value pages.

---

## Scaling the dataset (the real work)

The website is done. The moat is the data. To go from 10 → thousands:

1. **Seed** a master list (Wikipedia houseplant categories, horticultural DBs,
   the ASPCA toxic/non-toxic lists). Target 3,000–5,000 species/cultivars.
2. **Enrich** each with care attributes — LLM-assisted from real reference text,
   output strict JSON, low temperature.
3. **VERIFY toxicity against the ASPCA. Never let a model guess pet safety.**
   This is both an ethics line and a Google-trust line. `scripts/enrich.mjs`
   has the gate built in — rows with unverified safety get flagged, not published.
4. **Validate** against the required schema, then emit to `data/plants.json`.

`scripts/enrich.mjs` is a working scaffold — wire in your sources and LLM calls.

---

## The non-negotiable quality gate

Every page must independently earn its existence. Google's helpful-content and
spam updates specifically nuke thin, mass-generated doorway pages — and they take
the *whole domain* down, not just the bad pages.

What keeps you on the safe side (all built in here):
- Real, verified, comprehensive data per page
- The interactive finder competitors don't have
- Genuine comparison tables, not spun text
- Internal linking (every plant links to related plants + comparisons + safety)

Don't ship 5,000 pages of 200-word AI filler. Ship 5,000 pages that are each the
best answer to their query. Your engineering is the edge — use it.

---

## Monetization (layer in as traffic grows)

The `<AdSlot />` component marks every ad position — drop in your network code there.

- **Early (any traffic):** affiliate links where intent is commercial.
- **~10K pageviews/mo:** Ezoic (low threshold) for display ads.
- **~100K pageviews/mo:** Raptive / Mediavine — real RPMs, the actual money.

You picked display ads + broad traffic, so the strategy is pure surface area ×
quality × patience.

---

## The daily optimization loop (your forever-grind)

Once indexed, this is the dashboard you optimize:

1. **Mine Search Console** for queries ranking #8–20. Improve those pages
   (add the variant phrasings people actually search) → climb to top 5.
2. **Expand the dataset** → spawn more pages → more surface area.
3. **Build a few backlinks** (the one off-platform lever): plant-community
   engagement, the free finder tool as linkbait, guest posts. Lifts the whole
   catalog at once.
4. **Watch indexing rate**, kill dead patterns, double down on what ranks.

## Reality check on timeline

- Weeks 1–8 will look dead. Indexing is back-loaded. **This is where people quit.
  Don't.**
- Meaningful traffic: months 4–6.
- Ad-network-eligible traffic: months 6–12.
- A competently executed site in a live niche: realistically $1–8K/mo in that
  window, more if you keep compounding pages + links.

The asset compounds and you own the domain. That's the leverage.
```
