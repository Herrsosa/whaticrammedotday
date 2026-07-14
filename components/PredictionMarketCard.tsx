import { ArrowUpRight } from "@/components/icons";
import { formatDate } from "@/lib/formatters";
import type { PredictionMarket } from "@/lib/types";

export function PredictionMarketCard({ market, compact = false }: { market: PredictionMarket; compact?: boolean }) {
  return (
    <article className={`prediction-card${compact ? " prediction-card-compact" : ""}`}>
      <div className="prediction-card-topline">
        <p className="market-platform">{market.platform}</p>
        <p className="market-snapshot">Snapshot · {formatDate(market.snapshotAt)}</p>
      </div>
      <h3>{market.question}</h3>
      <div className="prediction-result">
        <div>
          <span className="data-label">Leading outcome</span>
          <strong>{market.outcome}</strong>
        </div>
        <div className="probability">
          <span className="data-label">Implied probability</span>
          <strong>{market.probabilityDisplay}</strong>
        </div>
      </div>
      <div className="prediction-card-bottom">
        <div>
          {market.volumeDisplay && <p><span className="data-label">Volume</span> {market.volumeDisplay}</p>}
          {market.liquidityNote && <p className="liquidity-note">{market.liquidityNote}</p>}
        </div>
        <a className="market-link" href={market.url} target="_blank" rel="noreferrer">
          View market <ArrowUpRight />
          <span className="sr-only"> on {market.platform} (opens in a new tab)</span>
        </a>
      </div>
    </article>
  );
}
