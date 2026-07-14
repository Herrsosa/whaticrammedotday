import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy", robots: { index: false, follow: true } };

export default function PrivacyPage() {
  return (
    <div className="shell legal-page page-shell">
      <p className="eyebrow">Site information</p>
      <h1>Privacy</h1>
      <p>This is a placeholder privacy notice for the first public version of What I Crammed Today.</p>
      <p>No analytics run unless the optional analytics environment variable is configured. Newsletter submissions are sent only to the external provider named by the configured newsletter URL.</p>
      <p>This notice should be replaced with a jurisdiction-appropriate policy before collecting subscriber data.</p>
    </div>
  );
}
