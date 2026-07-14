import Link from "next/link";

const categories = ["All", "AI", "Macro", "Crypto", "Other"];

export function TagFilter({ active, query }: { active: string; query?: string }) {
  return (
    <nav className="tag-filter" aria-label="Filter articles by topic">
      {categories.map((category) => {
        const params = new URLSearchParams();
        if (category !== "All") params.set("category", category);
        if (query) params.set("q", query);
        const href = params.size ? `/archive?${params.toString()}` : "/archive";
        return (
          <Link className={active === category ? "active" : ""} href={href} key={category} aria-current={active === category ? "page" : undefined}>
            {category}
          </Link>
        );
      })}
    </nav>
  );
}
