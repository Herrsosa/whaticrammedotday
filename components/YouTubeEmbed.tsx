"use client";

import { useState } from "react";
import { PlayIcon } from "@/components/icons";

function getYouTubeId(url: string) {
  try {
    return new URL(url).searchParams.get("v") ?? "";
  } catch {
    return "";
  }
}

export function YouTubeEmbed({ url, title }: { url: string; title: string }) {
  const [active, setActive] = useState(false);
  const videoId = getYouTubeId(url);

  return (
    <div className="youtube-shell">
      {active && videoId ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
        />
      ) : (
        <button type="button" className="youtube-placeholder" onClick={() => setActive(true)}>
          <span className="youtube-grid" aria-hidden="true" />
          <span className="youtube-play"><PlayIcon /> Play original conversation</span>
          <span className="youtube-privacy">YouTube loads only after you choose to play</span>
        </button>
      )}
    </div>
  );
}
