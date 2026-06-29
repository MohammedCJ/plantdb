"use client";
import { useState, useMemo } from "react";
import { getAllPlants } from "../../lib/plants";

export default function FindPage() {
  const all = getAllPlants();
  const [pet, setPet] = useState("any");
  const [light, setLight] = useState("any");
  const [difficulty, setDifficulty] = useState("any");

  const results = useMemo(() => {
    return all.filter((p) => {
      if (pet === "safe" && !p.petSafe) return false;
      if (light !== "any" && !p.light.toLowerCase().includes(light)) return false;
      if (difficulty !== "any" && !p.difficulty.toLowerCase().includes(difficulty))
        return false;
      return true;
    });
  }, [all, pet, light, difficulty]);

  const sel = {
    padding: "8px 12px",
    borderRadius: 8,
    border: "1px solid var(--line)",
    fontSize: 15,
    background: "#fff",
  };

  return (
    <>
      <h1>Find Your Perfect Houseplant</h1>
      <p style={{ color: "var(--muted)", fontSize: 17 }}>
        Filter by pet safety, light, and care difficulty to find a plant that fits your
        home.
      </p>

      <div
        style={{
          display: "flex",
          gap: 12,
          flexWrap: "wrap",
          margin: "20px 0",
          padding: 16,
          border: "1px solid var(--line)",
          borderRadius: 12,
          background: "#fff",
        }}
      >
        <label>
          <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 4 }}>Pets</div>
          <select style={sel} value={pet} onChange={(e) => setPet(e.target.value)}>
            <option value="any">No preference</option>
            <option value="safe">Must be pet-safe</option>
          </select>
        </label>
        <label>
          <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 4 }}>Light</div>
          <select style={sel} value={light} onChange={(e) => setLight(e.target.value)}>
            <option value="any">Any light</option>
            <option value="low">Low light</option>
            <option value="bright">Bright light</option>
            <option value="medium">Medium light</option>
          </select>
        </label>
        <label>
          <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 4 }}>
            Difficulty
          </div>
          <select
            style={sel}
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          >
            <option value="any">Any</option>
            <option value="easy">Easy</option>
            <option value="moderate">Moderate</option>
            <option value="hard">Hard</option>
          </select>
        </label>
      </div>

      <p style={{ color: "var(--muted)" }}>
        {results.length} plant{results.length !== 1 ? "s" : ""} match your filters
      </p>

      <div className="card-grid">
        {results.map((p) => (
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
