export const metadata = {
  title: "PlantDex — Houseplant Care & Pet Safety Database",
  description:
    "Care guides, pet-safety data, and comparisons for hundreds of houseplants. Verified toxicity information for cats and dogs.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <style>{`
          :root {
            --green: #2f5e3a;
            --green-light: #e7f0e9;
            --ink: #1d2421;
            --muted: #5c6b62;
            --line: #d9e2dc;
            --bg: #fbfdfb;
            --safe: #1f8a4c;
            --toxic: #c0392b;
          }
          * { box-sizing: border-box; }
          body {
            margin: 0;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            color: var(--ink);
            background: var(--bg);
            line-height: 1.6;
          }
          a { color: var(--green); text-decoration: none; }
          a:hover { text-decoration: underline; }
          .wrap { max-width: 820px; margin: 0 auto; padding: 0 20px; }
          header.site {
            border-bottom: 1px solid var(--line);
            background: #fff;
          }
          header.site .wrap { display: flex; align-items: center; gap: 20px; height: 60px; }
          header.site .logo { font-weight: 800; font-size: 20px; color: var(--green); }
          header.site nav { display: flex; gap: 18px; font-size: 15px; }
          h1 { font-size: 30px; line-height: 1.2; margin: 28px 0 8px; }
          h2 { font-size: 22px; margin: 32px 0 10px; border-bottom: 1px solid var(--line); padding-bottom: 6px; }
          .badge {
            display: inline-block; padding: 4px 12px; border-radius: 999px;
            font-size: 14px; font-weight: 700;
          }
          .badge.safe { background: #e3f5ea; color: var(--safe); }
          .badge.toxic { background: #fbe6e3; color: var(--toxic); }
          table.specs { width: 100%; border-collapse: collapse; margin: 16px 0; }
          table.specs td { padding: 10px 12px; border-bottom: 1px solid var(--line); vertical-align: top; }
          table.specs td:first-child { font-weight: 600; width: 38%; color: var(--muted); }
          .card-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 14px; margin: 16px 0; }
          .card {
            border: 1px solid var(--line); border-radius: 12px; padding: 16px;
            background: #fff; transition: box-shadow .15s;
          }
          .card:hover { box-shadow: 0 4px 14px rgba(0,0,0,.06); }
          .card .name { font-weight: 700; }
          .card .sci { font-style: italic; color: var(--muted); font-size: 14px; }
          .ad-slot {
            margin: 28px 0; padding: 18px; border: 1px dashed var(--line);
            border-radius: 10px; text-align: center; color: #9aa8a0; font-size: 13px;
            background: #fff;
          }
          footer.site { border-top: 1px solid var(--line); margin-top: 50px; padding: 24px 0; color: var(--muted); font-size: 14px; }
          .pill { display:inline-block; background: var(--green-light); color: var(--green); padding: 2px 10px; border-radius: 6px; font-size: 13px; margin: 2px 4px 2px 0; }
        `}</style>
        <header className="site">
          <div className="wrap">
            <a className="logo" href="/">🌿 PlantDex</a>
            <nav>
              <a href="/find">Find a Plant</a>
              <a href="/toxic-to/cats">Toxic to Cats</a>
              <a href="/toxic-to/dogs">Toxic to Dogs</a>
            </nav>
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer className="site">
          <div className="wrap">
            Toxicity data referenced from the ASPCA. Always consult a veterinarian if you
            suspect your pet has ingested a plant. · PlantDex
          </div>
        </footer>
      </body>
    </html>
  );
}

// Reusable ad slot — drop your Ezoic/Raptive/AdSense code here later
export function AdSlot({ label = "Advertisement" }) {
  return <div className="ad-slot">{label}</div>;
}
