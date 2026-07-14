import { ArrowUpRight } from "@/components/icons";
import { formatDate } from "@/lib/formatters";
import type { ArticleMeta } from "@/lib/types";

export function EpisodeDetails({ article }: { article: ArticleMeta }) {
  return (
    <aside className="episode-details" aria-labelledby="episode-details-title">
      <p className="component-label" id="episode-details-title">Original conversation</p>
      <dl>
        <div><dt>Episode</dt><dd>{article.episode.title}</dd></div>
        <div><dt>Guest</dt><dd>{article.episode.guest}</dd></div>
        <div><dt>Show</dt><dd>{article.episode.show}</dd></div>
        <div><dt>Duration</dt><dd>{article.episode.duration}</dd></div>
        <div><dt>Market snapshot</dt><dd>{formatDate(article.marketSnapshotAt)}</dd></div>
      </dl>
      <a className="text-link" href={article.episode.youtubeUrl} target="_blank" rel="noreferrer">
        Watch the original conversation <ArrowUpRight />
      </a>
    </aside>
  );
}
