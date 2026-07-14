import Link from "next/link";
import { MenuIcon, SearchIcon } from "@/components/icons";

const navigation = [
  { label: "Latest", href: "/#this-week" },
  { label: "Archive", href: "/archive" },
  { label: "Methodology", href: "/methodology" },
  { label: "About", href: "/about" },
];

export function Header() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="wordmark" href="/" aria-label="What I Crammed Today, home">
          <span>What I Crammed</span>
          <span>Today</span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.label} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Link className="search-link" href="/archive#archive-search" aria-label="Search the archive">
            <SearchIcon />
          </Link>
          <Link className="button button-small" href="/#newsletter">
            Subscribe
          </Link>
          <details className="mobile-menu">
            <summary aria-label="Open navigation menu">
              <MenuIcon />
            </summary>
            <nav aria-label="Mobile navigation">
              {navigation.map((item) => (
                <Link key={item.label} href={item.href}>
                  {item.label}
                </Link>
              ))}
              <Link href="/#newsletter">Subscribe</Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
