import { getAllArticles } from "@/lib/articles";

function escapeXml(value: string) {
  return value.replace(/[<>&'\"]/g, (character) => ({
    "<": "&lt;",
    ">": "&gt;",
    "&": "&amp;",
    "'": "&apos;",
    '\"': "&quot;",
  })[character] ?? character);
}

export function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://whaticrammedtoday.com";
  const articles = getAllArticles();
  const items = articles.map((article) => `
    <item>
      <title>${escapeXml(article.title)}</title>
      <link>${baseUrl}/articles/${article.slug}</link>
      <guid isPermaLink="true">${baseUrl}/articles/${article.slug}</guid>
      <description>${escapeXml(article.subtitle)}</description>
      <pubDate>${new Date(`${article.publishedAt}T00:00:00Z`).toUTCString()}</pubDate>
      <category>${escapeXml(article.category)}</category>
    </item>`).join("");

  const rss = `<?xml version="1.0" encoding="UTF-8" ?>
  <rss version="2.0">
    <channel>
      <title>What I Crammed Today</title>
      <link>${baseUrl}</link>
      <description>Long-form ideas, tested against markets.</description>
      <language>en-gb</language>
      <lastBuildDate>${new Date("2026-07-13T00:00:00Z").toUTCString()}</lastBuildDate>
      ${items}
    </channel>
  </rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
