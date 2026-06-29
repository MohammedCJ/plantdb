import {
  getAllComparisonPairs,
  getComparisonPair,
} from "../../../lib/plants";
import { AdSlot } from "../../layout";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return getAllComparisonPairs().map(([a, b]) => ({ pair: `${a}-vs-${b}` }));
}

export function generateMetadata({ params }) {
  const pair = getComparisonPair(params.pair);
  if (!pair) return {};
  const [a, b] = pair;
  return {
    title: `${a.commonName} vs ${b.commonName}: Which Should You Grow?`,
    description: `${a.commonName} vs ${b.commonName} compared on care difficulty, light, watering, and pet safety. Find out which houseplant suits you.`,
    alternates: { canonical: `/compare/${params.pair}` },
  };
}

function Row({ label, a, b }) {
  return (
    <tr>
      <td>{label}</td>
      <td>{a}</td>
      <td>{b}</td>
    </tr>
  );
}

export default function ComparePage({ params }) {
  const pair = getComparisonPair(params.pair);
  if (!pair) return notFound();
  const [a, b] = pair;

  return (
    <>
      <h1>{a.commonName} vs {b.commonName}</h1>
      <p style={{ color: "var(--muted)", fontSize: 17 }}>
        A side-by-side comparison of {a.commonName} and {b.commonName} on the factors
        that actually decide which one thrives in your home.
      </p>

      <AdSlot />

      <table className="specs">
        <tbody>
          <tr>
            <td></td>
            <td><strong><a href={`/plants/${a.slug}`}>{a.commonName}</a></strong></td>
            <td><strong><a href={`/plants/${b.slug}`}>{b.commonName}</a></strong></td>
          </tr>
          <Row label="Pet safety"
            a={a.petSafe ? "✓ Safe" : `⚠ Toxic to ${a.toxicTo.join("/")}`}
            b={b.petSafe ? "✓ Safe" : `⚠ Toxic to ${b.toxicTo.join("/")}`} />
          <Row label="Difficulty" a={a.difficulty} b={b.difficulty} />
          <Row label="Light" a={a.light} b={b.light} />
          <Row label="Water" a={a.water} b={b.water} />
          <Row label="Humidity" a={a.humidity} b={b.humidity} />
          <Row label="Growth rate" a={a.growthRate} b={b.growthRate} />
          <Row label="Mature size" a={a.matureSize} b={b.matureSize} />
        </tbody>
      </table>

      <h2>Which Should You Choose?</h2>
      <p>
        {a.difficulty === b.difficulty
          ? `Both are rated ${a.difficulty.toLowerCase()} to care for.`
          : `${a.commonName} is ${a.difficulty.toLowerCase()} while ${b.commonName} is ${b.difficulty.toLowerCase()} — pick based on how much attention you want to give.`}{" "}
        {a.petSafe && !b.petSafe
          ? `If you have pets, ${a.commonName} is the safer choice.`
          : b.petSafe && !a.petSafe
          ? `If you have pets, ${b.commonName} is the safer choice.`
          : a.petSafe && b.petSafe
          ? "Both are pet-safe, so either works in a home with cats or dogs."
          : "Both are toxic to pets, so keep either out of reach of curious animals."}
      </p>

      <AdSlot />
    </>
  );
}
