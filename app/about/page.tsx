import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Why What I Crammed Today turns long conversations into arguments worth testing.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="shell page-shell about-page">
      <header className="page-header">
        <p className="eyebrow">About the publication</p>
        <h1>About What I Crammed Today</h1>
      </header>
      <div className="about-copy">
        <p>Important ideas increasingly appear first in long podcasts, interviews and conversations. But listening is not the same as understanding.</p>
        <p>What I Crammed Today identifies the argument inside a conversation, explains it clearly, tests it against evidence and connects it to markets where the disagreement becomes measurable.</p>
        <p>The goal is not to consume more content. It is to extract the few ideas worth thinking about.</p>
      </div>
      <aside className="about-principle">
        <p className="eyebrow">The editorial test</p>
        <p>Can the argument be stated clearly, challenged fairly and shown to be wrong?</p>
      </aside>
    </div>
  );
}
