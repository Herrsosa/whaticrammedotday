import { ImageResponse } from "next/og";
import { getArticleBySlug } from "@/lib/articles";

export const alt = "What I Crammed Today article card";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  const title = article?.title ?? "Long-form ideas, tested against markets.";
  const category = article?.category ?? "Market intelligence";
  const guest = article?.episode.guest ?? "What I Crammed Today";

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#f3efe7", color: "#181817", padding: "56px 64px", fontFamily: "Georgia, serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "2px solid #181817", paddingBottom: 22, fontFamily: "Arial, sans-serif", fontSize: 20, textTransform: "uppercase", letterSpacing: 2 }}>
        <span>What I Crammed Today</span><span style={{ color: "#8f2e24" }}>{category}</span>
      </div>
      <div style={{ display: "flex", flex: 1, alignItems: "center" }}>
        <h1 style={{ fontSize: 78, lineHeight: 0.98, fontWeight: 500, maxWidth: 1000, letterSpacing: -3 }}>{title}</h1>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #bcb6aa", paddingTop: 20, fontFamily: "Arial, sans-serif", fontSize: 22 }}>
        <span>With {guest}</span><span>Long-form ideas, tested against markets.</span>
      </div>
    </div>,
    size,
  );
}
