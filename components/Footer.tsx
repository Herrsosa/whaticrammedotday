import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <Link className="footer-wordmark" href="/">What I Crammed Today</Link>
          <p className="footer-tagline">Long-form ideas, tested against markets.</p>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          <Link href="/#latest">Latest</Link>
          <Link href="/archive">Archive</Link>
          <Link href="/methodology">Methodology</Link>
          <Link href="/about">About</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
        <div>
          <p className="footer-label">The weekly argument</p>
          <NewsletterForm compact />
        </div>
      </div>
      <div className="shell footer-disclosure">
        <p>
          Content is provided for information and discussion only. It is not investment, legal or tax advice.
          Prediction-market prices are snapshots and may change quickly. Related assets are included for context,
          not as recommendations. Market and product availability varies by jurisdiction.
        </p>
        <p>© {new Date().getFullYear()} What I Crammed Today</p>
      </div>
    </footer>
  );
}
