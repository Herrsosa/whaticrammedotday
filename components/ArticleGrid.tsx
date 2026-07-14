import type { ArticleMeta } from "@/lib/types";
import { ArticleCard } from "@/components/ArticleCard";

export function ArticleGrid({ articles }: { articles: ArticleMeta[] }) {
  return (
    <div className="article-grid">
      {articles.map((article) => <ArticleCard article={article} key={article.slug} />)}
    </div>
  );
}
