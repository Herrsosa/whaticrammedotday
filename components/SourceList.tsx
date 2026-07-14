import { ArrowUpRight } from "@/components/icons";
import { articleSources } from "@/lib/markets";
import type { Source } from "@/lib/types";

export function SourceList({ sources = articleSources }: { sources?: Source[] }) {
  return (
    <ol className="source-list">
      {sources.map((source) => (
        <li key={source.url}>
          <div>
            <p className="source-publisher">{source.publisher}</p>
            <a href={source.url} target="_blank" rel="noreferrer">
              {source.title} <ArrowUpRight />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            {source.note && <p>{source.note}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
