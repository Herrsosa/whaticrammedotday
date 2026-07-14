import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import type { AnchorHTMLAttributes, HTMLAttributes } from "react";
import { ArticlePredictionMarkets, RelatedPublicMarkets } from "@/components/ArticleMarketSections";
import { AIInfrastructureMap } from "@/components/AIInfrastructureMap";
import { AITaskFlow } from "@/components/AITaskFlow";
import { ArticleToc } from "@/components/ArticleToc";
import { CompanyExplorer } from "@/components/CompanyExplorer";
import { ArrowUpRight } from "@/components/icons";
import { EditorialNote } from "@/components/EditorialNote";
import { EpisodeDetails } from "@/components/EpisodeDetails";
import { EvidenceNote } from "@/components/EvidenceNote";
import { SourceList } from "@/components/SourceList";
import { SpeakerClaim } from "@/components/SpeakerClaim";
import { TensionTable } from "@/components/TensionTable";
import { ThesisBox } from "@/components/ThesisBox";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";
import { JevonsCalculator } from "@/components/JevonsCalculator";
import { getAllArticles, getArticleBySlug } from "@/lib/articles";
import { articleSectionId, formatDate } from "@/lib/formatters";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.subtitle,
    alternates: { canonical: `/articles/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.subtitle,
      url: `/articles/${article.slug}`,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      tags: article.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.subtitle,
    },
  };
}

function Heading2({ children, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  const id = articleSectionId(String(children));
  return <h2 id={id} {...props}>{children}</h2>;
}

function Heading3({ children, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  const id = articleSectionId(String(children));
  return <h3 id={id} {...props}>{children}</h3>;
}

function ArticleLink({ href = "", children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const external = href.startsWith("http");
  if (!external) return <Link href={href} {...props}>{children}</Link>;
  return (
    <a href={href} target="_blank" rel="noreferrer" {...props}>
      {children} <ArrowUpRight />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

const mdxComponents = {
  h2: Heading2,
  h3: Heading3,
  a: ArticleLink,
  ThesisBox,
  SpeakerClaim,
  EvidenceNote,
  EditorialNote,
  TensionTable,
  ArticlePredictionMarkets,
  RelatedPublicMarkets,
  SourceList,
  JevonsCalculator,
  AIInfrastructureMap,
  AITaskFlow,
  CompanyExplorer,
};

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://whaticrammedtoday.com";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.subtitle,
    image: `${siteUrl}${article.heroImage}`,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    publisher: { "@type": "Organization", name: "What I Crammed Today", url: siteUrl },
    mainEntityOfPage: `${siteUrl}/articles/${article.slug}`,
    about: article.tags,
  };

  return (
    <article className="article-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <header className="article-header shell">
        <Link className="eyebrow" href="/archive?category=AI">{article.category}</Link>
        <h1>{article.title}</h1>
        <p className="article-deck">{article.subtitle}</p>
        <div className="article-header-meta">
          <p>Published {formatDate(article.publishedAt)}</p>
          <p>Updated {formatDate(article.updatedAt)}</p>
          <p>{article.readTime} read</p>
          <p>{article.category}</p>
          <p>{article.episode.guest}</p>
          <p>{article.episode.show}</p>
        </div>
      </header>

      <figure className="article-hero-image shell">
        <div>
          <Image
            src={article.heroImage}
            alt={article.heroImageAlt}
            fill
            priority
            sizes="(max-width: 1240px) 100vw, 1200px"
          />
        </div>
        <figcaption>Editorial illustration: compute, memory, networking, cooling and power inside the physical AI stack.</figcaption>
      </figure>

      <div className="article-media shell-narrow">
        <YouTubeEmbed url={article.episode.youtubeUrl} title={article.episode.title} />
        <EpisodeDetails article={article} />
      </div>

      <div className="article-layout shell">
        <ArticleToc />
        <div className="article-body">
          <MDXRemote source={article.content} components={mdxComponents} />
        </div>
        <aside className="article-side-note" aria-label="Market data reminder">
          <p className="component-label">A note on numbers</p>
          <p>Market figures in this article are frozen at {formatDate(article.marketSnapshotAt)}. Follow the source links for current prices.</p>
        </aside>
      </div>
    </article>
  );
}
