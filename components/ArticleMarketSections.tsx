import { PredictionMarketCard } from "@/components/PredictionMarketCard";
import { PublicMarketCard } from "@/components/PublicMarketCard";
import { predictionMarkets, publicMarkets } from "@/lib/markets";

export function ArticlePredictionMarkets() {
  return (
    <div className="article-market-stack">
      {predictionMarkets.map((market) => (
        <PredictionMarketCard market={market} compact key={market.url} />
      ))}
    </div>
  );
}

export function RelatedPublicMarkets() {
  return (
    <div className="public-market-grid">
      {publicMarkets.map((market) => <PublicMarketCard market={market} key={market.ticker} />)}
    </div>
  );
}
