import {
  getAllSlugs,
  getPlantBySlug,
  getRelatedPlants,
} from "../../../lib/plants";
import { AdSlot } from "../../layout";
import { notFound } from "next/navigation";

// Pre-render a static page for every plant at build time
export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

// Per-page SEO metadata — title/description tuned to long-tail queries
export function generateMetadata({ params }) {
  const p = getPlantBySlug(params.slug);
  if (!p) return {};
  const safety = p.petSafe
    ? "Safe for cats and dogs"
    : `Toxic to ${p.toxicTo.join(" and ")}`;
  return {
    title: `${p.commonName} Care Guide: Light, Water & Pet Safety`,
    description: `How to care for ${p.commonName} (${p.scientificName}): light, watering, humidity, and is it pet-safe? ${safety}. Verified care guide.`,
    alternates: { canonical: `/plants/${p.slug}` },
  };
}

export default function PlantPage({ params }) {
  const p = getPlantBySlug(params.slug);
  if (!p) return notFound();
  const related = getRelatedPlants(p);

  // Schema.org structured data helps Google understand and feature the page
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${p.commonName} Care Guide`,
    about: p.scientificName,
    description: `Care and pet-safety guide for ${p.commonName}.`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <h1>{p.commonName} Care Guide</h1>
      <p className="sci" style={{ fontSize: 17, marginTop: -4 }}>
        {p.scientificName} · {p.family}
        {p.otherNames?.length ? ` · also called ${p.otherNames.join(", ")}` : ""}
      </p>

      <div style={{ margin: "14px 0" }}>
        <span className={`badge ${p.petSafe ? "safe" : "toxic"}`}>
          {p.petSafe
            ? "✓ Safe for cats & dogs"
            : `⚠ Toxic to ${p.toxicTo.join(" & ")}`}
        </span>
        <span className="pill" style={{ marginLeft: 8 }}>{p.difficulty} care</span>
        <span className="pill">{p.light} light</span>
      </div>

      <AdSlot />

      <h2>Is {p.commonName} Toxic to Pets?</h2>
      <p>{p.toxicityDetail}</p>
      {!p.petSafe && (
        <p style={{ color: "var(--muted)" }}>
          <strong>Toxic principle:</strong> {p.toxicPrinciple}. If you have curious
          pets, see our{" "}
          <a href={`/toxic-to/${p.toxicTo[0]}`}>full list of plants toxic to {p.toxicTo[0]}</a>{" "}
          and consider a pet-safe alternative from the{" "}
          <a href="/find">plant finder</a>.
        </p>
      )}

      <h2>Care at a Glance</h2>
      <table className="specs">
        <tbody>
          <tr><td>Light</td><td>{p.lightDetail}</td></tr>
          <tr><td>Water</td><td>{p.waterDetail}</td></tr>
          <tr><td>Humidity</td><td>{p.humidity} ({p.humidityPct})</td></tr>
          <tr><td>Temperature</td><td>{p.tempMinC}–{p.tempMaxC}°C</td></tr>
          <tr><td>Difficulty</td><td>{p.difficulty}</td></tr>
          <tr><td>Growth rate</td><td>{p.growthRate}</td></tr>
          <tr><td>Mature size</td><td>{p.matureSize}</td></tr>
          <tr><td>Soil</td><td>{p.soil}</td></tr>
          <tr><td>Fertilizer</td><td>{p.fertilizer}</td></tr>
          <tr><td>Propagation</td><td>{p.propagation}</td></tr>
          <tr><td>Native to</td><td>{p.nativeRegion}</td></tr>
        </tbody>
      </table>

      <h2>Common Problems</h2>
      <table className="specs">
        <tbody>
          {p.commonProblems.map((c, i) => (
            <tr key={i}>
              <td>{c.problem}</td>
              <td>{c.cause}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <AdSlot />

      {related.length > 0 && (
        <>
          <h2>Similar Plants</h2>
          <div className="card-grid">
            {related.map((r) => (
              <a className="card" key={r.slug} href={`/plants/${r.slug}`}>
                <div className="name">{r.commonName}</div>
                <div className="sci">{r.scientificName}</div>
                <div style={{ marginTop: 8 }}>
                  <span className={`badge ${r.petSafe ? "safe" : "toxic"}`}>
                    {r.petSafe ? "Pet-safe" : "Toxic to pets"}
                  </span>
                </div>
              </a>
            ))}
          </div>
          <p style={{ marginTop: 16 }}>
            Compare directly:{" "}
            {related.slice(0, 2).map((r, i) => {
              const pair = [p.slug, r.slug].sort().join("-vs-");
              return (
                <span key={r.slug}>
                  {i > 0 ? " · " : ""}
                  <a href={`/compare/${pair}`}>
                    {p.commonName} vs {r.commonName}
                  </a>
                </span>
              );
            })}
          </p>
        </>
      )}
    </>
  );
}
