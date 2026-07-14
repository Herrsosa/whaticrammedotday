import { ImageResponse } from "next/og";

export const alt = "What I Crammed Today — Long-form ideas, tested against markets";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f3efe7", color: "#181817", padding: "60px 66px" }}>
      <div style={{ display: "flex", fontFamily: "Arial, sans-serif", fontSize: 22, textTransform: "uppercase", letterSpacing: 3, borderBottom: "2px solid #181817", paddingBottom: 22 }}>What I Crammed Today</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontFamily: "Arial, sans-serif", fontSize: 20, color: "#8f2e24", textTransform: "uppercase", letterSpacing: 3, marginBottom: 24 }}>Conversations → Arguments → Markets</span>
        <span style={{ fontFamily: "Georgia, serif", fontSize: 88, lineHeight: 0.98, letterSpacing: -3 }}>Long-form ideas,<br />tested against markets.</span>
      </div>
      <div style={{ display: "flex", fontFamily: "Arial, sans-serif", fontSize: 20, borderTop: "1px solid #bcb6aa", paddingTop: 20 }}>An independent editorial publication</div>
    </div>,
    size,
  );
}
