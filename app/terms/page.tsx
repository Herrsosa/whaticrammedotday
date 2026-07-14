import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms", robots: { index: false, follow: true } };

export default function TermsPage() {
  return (
    <div className="shell legal-page page-shell">
      <p className="eyebrow">Site information</p>
      <h1>Terms</h1>
      <p>This is a placeholder terms page for the first public version of What I Crammed Today.</p>
      <p>Content is provided for information and discussion only. It is not investment, legal or tax advice. Historical market snapshots may differ materially from current market prices.</p>
      <p>This page should be replaced with jurisdiction-appropriate terms before launch.</p>
    </div>
  );
}
