import type { Metadata } from "next";
import { ArticleGrid } from "@/components/ArticleGrid";
import { SearchIcon } from "@/components/icons";
import { TagFilter } from "@/components/TagFilter";
import { getAllArticles } from "@/lib/articles";
import { articleTopic } from "@/lib/formatters";

export const metadata: Metadata = {
  title: "Archive",
  description: "Browse every What I Crammed Today analysis by topic, guest, show or tag.",
  alternates: { canonical: "/archive" },
};

type SearchParams = Promise<{ q?: string; category?: string }>;

export default async function ArchivePage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const query = params.q?.trim() ?? "";
  const requestedCategory = params.category ?? "All";
  const activeCategory = ["AI", "Macro", "Crypto", "Other"].includes(requestedCategory) ? requestedCategory : "All";
  const queryLower = query.toLowerCase();

  const articles = getAllArticles().filter((article) => {
    const matchesCategory = activeCategory === "All" || articleTopic(article.category) === activeCategory;
    const haystack = [
      article.title,
      article.subtitle,
      article.episode.guest,
      article.episode.show,
      article.category,
      ...article.tags,
    ].join(" ").toLowerCase();
    return matchesCategory && (!queryLower || haystack.includes(queryLower));
  });

  return (
    <div className="shell page-shell">
      <header className="page-header archive-header">
        <p className="eyebrow">The complete index</p>
        <h1>Archive</h1>
        <p>Search every analysis by argument, guest, podcast or market theme.</p>
      </header>

      <div className="archive-controls" id="archive-search">
        <form className="archive-search" action="/archive" role="search">
          <label htmlFor="archive-query">Search the archive</label>
          <div>
            <SearchIcon />
            <input
              id="archive-query"
              name="q"
              type="search"
              defaultValue={query}
              placeholder="Title, guest, show or tag"
            />
            {activeCategory !== "All" && <input type="hidden" name="category" value={activeCategory} />}
            <button type="submit">Search</button>
          </div>
        </form>
        <TagFilter active={activeCategory} query={query} />
      </div>

      <div className="archive-result-line">
        <p>{articles.length} {articles.length === 1 ? "analysis" : "analyses"} · Newest first</p>
      </div>

      {articles.length > 0 ? (
        <ArticleGrid articles={articles} />
      ) : (
        <div className="empty-state">
          <p className="eyebrow">Nothing found</p>
          <h2>No analysis matches that search.</h2>
          <p>Try a broader term or choose a different topic.</p>
          <a className="button" href="/archive">Clear filters</a>
        </div>
      )}
    </div>
  );
}
