import { getAllPlants, getPlantsSafeFor, getPlantsToxicTo } from "../lib/plants";
import { AdSlot } from "./layout";

export default function Home() {
  const plants = getAllPlants();
  const safe = getPlantsSafeFor();
  return (
    <>
      <h1>Houseplant Care & Pet-Safety Database</h1>
      <p style={{ color: "var(--muted)", fontSize: 17 }}>
        Verified care guides and ASPCA-referenced toxicity data for {plants.length}+
        houseplants. Find the right plant for your light, your schedule, and your pets.
      </p>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", margin: "20px 0" }}>
        <a className="pill" href="/toxic-to/cats">Plants toxic to cats</a>
        <a className="pill" href="/toxic-to/dogs">Plants toxic to dogs</a>
        <a className="pill" href="/find">Pet-safe plant finder</a>
      </div>

      <AdSlot />

      <h2>All Plants</h2>
      <div className="card-grid">
        {plants.map((p) => (
          <a className="card" key={p.slug} href={`/plants/${p.slug}`}>
            <div className="name">{p.commonName}</div>
            <div className="sci">{p.scientificName}</div>
            <div style={{ marginTop: 8 }}>
              <span className={`badge ${p.petSafe ? "safe" : "toxic"}`}>
                {p.petSafe ? "Pet-safe" : "Toxic to pets"}
              </span>
            </div>
          </a>
        ))}
      </div>
    </>
  );
}
