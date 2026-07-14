import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Methodology",
  description: "How What I Crammed Today separates claims, evidence, narratives and market signals.",
  alternates: { canonical: "/methodology" },
};

const sections = [
  ["01", "We find the claim", "We do not summarise every topic discussed. We identify the central argument."],
  ["02", "We separate voices", "We clearly distinguish what the guest claims, what observable evidence shows, what the prevailing narrative appears to be and what the publication concludes."],
  ["03", "We look for tension", "The most useful section is often where the guest and the current narrative disagree."],
  ["04", "We make the thesis falsifiable", "Every article should explain what evidence would weaken or disprove the argument."],
  ["05", "We connect the markets", "Relevant assets and prediction markets are included to make the debate concrete, not as recommendations."],
  ["06", "We show the timestamp", "Market prices and probabilities must always include the time or date at which they were recorded."],
];

export default function MethodologyPage() {
  return (
    <div className="shell page-shell methodology-page">
      <header className="page-header">
        <p className="eyebrow">Editorial method</p>
        <h1>How we turn conversations into market intelligence</h1>
        <p>A repeatable way to move from an interesting conversation to an argument that can be tested.</p>
      </header>
      <div className="methodology-grid">
        {sections.map(([number, title, description]) => (
          <section key={number}>
            <p className="methodology-number">{number}</p>
            <div><h2>{title}</h2><p>{description}</p></div>
          </section>
        ))}
      </div>
      <blockquote className="methodology-quote">
        <p>
          Prediction markets are useful signals, not sources of truth. Prices can be distorted by low liquidity,
          unclear resolution rules, participant bias or changing information.
        </p>
      </blockquote>
      <section className="voice-legend" aria-labelledby="voice-legend-heading">
        <div>
          <p className="eyebrow">Reading key</p>
          <h2 id="voice-legend-heading">Four voices, kept distinct</h2>
        </div>
        <dl>
          <div><dt>Guest claim</dt><dd>What the speaker argues or reports from their own experience.</dd></div>
          <div><dt>Verified evidence</dt><dd>Observable information with a source the reader can inspect.</dd></div>
          <div><dt>Editorial interpretation</dt><dd>Our reconstruction, synthesis or conclusion.</dd></div>
          <div><dt>Market signal</dt><dd>A timestamped view of participant expectations—not an objective fact.</dd></div>
        </dl>
      </section>
    </div>
  );
}
