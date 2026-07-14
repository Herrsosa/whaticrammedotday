import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { formatDate } from "@/lib/formatters";
import type { ArticleMeta } from "@/lib/types";

export function ArticleCard({ article }: { article: ArticleMeta }) {
  return (
    <article className="article-card">
      <Link className="article-card-image" href={`/articles/${article.slug}`} tabIndex={-1} aria-hidden="true">
        <Image src={article.heroImage} alt="" fill sizes="(max-width: 760px) 100vw, 560px" />
      </Link>
      <div className="article-card-content">
        <p className="eyebrow">{article.category}</p>
        <h3><Link href={`/articles/${article.slug}`}>{article.title}</Link></h3>
        <p className="article-card-subtitle">{article.subtitle}</p>
        <p className="article-byline">
          {article.episode.guest} · <span>{article.episode.show}</span>
        </p>
        <div className="article-card-footer">
          <p>{formatDate(article.publishedAt)} <span aria-hidden="true">·</span> {article.readTime}</p>
          <Link className="text-link" href={`/articles/${article.slug}`}>
            Read <ArrowRight />
          </Link>
        </div>
      </div>
    </article>
  );
}
