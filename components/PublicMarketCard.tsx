import { ArrowUpRight } from "@/components/icons";
import type { PublicMarket } from "@/lib/types";

export function PublicMarketCard({ market }: { market: PublicMarket }) {
  return (
    <article className="public-market-card">
      <div className="public-market-identity">
        <p className="ticker">{market.ticker}</p>
        <div><h3>{market.name}</h3><p>{market.assetClass}</p></div>
      </div>
      <p className="public-market-relationship">{market.relationship}</p>
      {market.platformUrl && (
        <a className="market-link" href={market.platformUrl} target="_blank" rel="noreferrer">
          {market.platformLabel ?? "Explore asset"} <ArrowUpRight />
        </a>
      )}
    </article>
  );
}
