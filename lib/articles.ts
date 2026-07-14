import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Article, ArticleMeta } from "@/lib/types";

const articlesDirectory = path.join(process.cwd(), "content", "articles");

function assertArticleMeta(data: Record<string, unknown>, filename: string): ArticleMeta {
  const required = [
    "title",
    "subtitle",
    "slug",
    "publishedAt",
    "updatedAt",
    "category",
    "readTime",
    "heroImage",
    "heroImageAlt",
    "marketSnapshotAt",
    "episode",
  ];

  for (const key of required) {
    if (!data[key]) throw new Error(`Missing frontmatter field "${key}" in ${filename}`);
  }

  if (!Array.isArray(data.tags)) {
    throw new Error(`Frontmatter field "tags" must be an array in ${filename}`);
  }

  return data as ArticleMeta;
}

function readArticle(filename: string): Article {
  const fullPath = path.join(articlesDirectory, filename);
  const source = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(source);
  return { ...assertArticleMeta(data, filename), content };
}

export function getAllArticles({ includeDrafts = false } = {}): Article[] {
  if (!fs.existsSync(articlesDirectory)) return [];

  return fs
    .readdirSync(articlesDirectory)
    .filter((filename) => filename.endsWith(".mdx"))
    .map(readArticle)
    .filter((article) => includeDrafts || !article.draft)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getArticleBySlug(slug: string): Article | undefined {
  return getAllArticles().find((article) => article.slug === slug);
}

export function getFeaturedArticle(): Article | undefined {
  return getAllArticles().find((article) => article.featured) ?? getAllArticles()[0];
}
