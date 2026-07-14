import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { formatDate } from "@/lib/formatters";
import type { ArticleMeta } from "@/lib/types";

type HeroArticleProps = {
  article: ArticleMeta;
  bannerImage?: string;
  bannerImageAlt?: string;
};

export function HeroArticle({ article, bannerImage, bannerImageAlt }: HeroArticleProps) {
  const image = bannerImage ?? article.heroImage;
  const imageAlt = bannerImageAlt ?? article.heroImageAlt;

  return (
    <article className="featured-article">
      <Link className="featured-image" href={`/articles/${article.slug}`}>
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="(max-width: 1220px) 100vw, 1220px"
        />
        <span className="featured-image-caption">Compute · Memory · Networks · Power</span>
      </Link>
      <div className="featured-copy">
        <div className="featured-main-copy">
          <p className="eyebrow">{article.category}</p>
          <h2><Link href={`/articles/${article.slug}`}>{article.title}</Link></h2>
          <p className="featured-subtitle">{article.subtitle}</p>
        </div>
        <div className="featured-essentials">
          <p className="featured-byline">
            <strong>{article.episode.guest}</strong> on {article.episode.show}
          </p>
          <p className="featured-date">{formatDate(article.publishedAt)} · {article.readTime} read</p>
          <div className="featured-actions">
            <Link className="button" href={`/articles/${article.slug}`}>Read analysis <ArrowRight /></Link>
            <a className="text-link" href={article.episode.youtubeUrl} target="_blank" rel="noreferrer">
              Watch conversation <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
