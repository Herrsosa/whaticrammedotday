export type Episode = {
  title: string;
  show: string;
  guest: string;
  youtubeUrl: string;
  duration: string;
};

export type ArticleMeta = {
  title: string;
  subtitle: string;
  slug: string;
  publishedAt: string;
  updatedAt: string;
  category: string;
  tags: string[];
  featured: boolean;
  draft: boolean;
  readTime: string;
  heroImage: string;
  heroImageAlt: string;
  marketSnapshotAt: string;
  episode: Episode;
};

export type Article = ArticleMeta & {
  content: string;
};

export type PredictionMarket = {
  platform: "Kalshi" | "Polymarket" | "Metaculus" | string;
  question: string;
  outcome: string;
  probability?: number;
  probabilityDisplay: string;
  volumeDisplay?: string;
  snapshotAt: string;
  liquidityNote?: string;
  url: string;
};

export type PublicMarket = {
  name: string;
  ticker: string;
  relationship: string;
  assetClass: "Equity" | "Commodity" | "Crypto" | "ETF";
  platformUrl?: string;
  platformLabel?: string;
};

export type Source = {
  title: string;
  publisher: string;
  url: string;
  note?: string;
};
