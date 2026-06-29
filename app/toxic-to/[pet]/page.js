import { PETS, getPlantsToxicTo, getPlantsSafeFor } from "../../../lib/plants";
import { AdSlot } from "../../layout";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return PETS.map((pet) => ({ pet }));
}

export function generateMetadata({ params }) {
  const pet = params.pet;
  return {
    title: `Plants Toxic to ${cap(pet)} (and Safe Alternatives) — Full List`,
    description: `Complete, ASPCA-referenced list of common houseplants toxic to ${pet}, with symptoms and pet-safe alternatives you can grow instead.`,
    alternates: { canonical: `/toxic-to/${pet}` },
  };
}

function cap(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export default function ToxicToPage({ params }) {
  const pet = params.pet;
  if (!PETS.includes(pet)) return notFound();
  const toxic = getPlantsToxicTo(pet);
  const safe = getPlantsSafeFor();

  return (
    <>
      <h1>Houseplants Toxic to {cap(pet)}</h1>
      <p style={{ color: "var(--muted)", fontSize: 17 }}>
        These common houseplants are toxic to {pet} according to the ASPCA. If your{" "}
        {pet === "cats" ? "cat" : "dog"} has eaten any of them, contact your
        veterinarian. Scroll down for {safe.length} pet-safe alternatives.
      </p>

      <AdSlot />

      <h2>Toxic Plants ({toxic.length})</h2>
      <table className="specs">
        <tbody>
          {toxic.map((p) => (
            <tr key={p.slug}>
              <td><a href={`/plants/${p.slug}`}>{p.commonName}</a></td>
              <td>{p.toxicityDetail}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <AdSlot />

      <h2>Pet-Safe Alternatives ({safe.length})</h2>
      <p>Grow these instead — all non-toxic to cats and dogs per the ASPCA:</p>
      <div className="card-grid">
        {safe.map((p) => (
          <a className="card" key={p.slug} href={`/plants/${p.slug}`}>
            <div className="name">{p.commonName}</div>
            <div className="sci">{p.scientificName}</div>
            <div style={{ marginTop: 8 }}>
              <span className="badge safe">Pet-safe</span>
            </div>
          </a>
        ))}
      </div>
    </>
  );
}
