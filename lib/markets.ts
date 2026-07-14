import type { PredictionMarket, PublicMarket, Source } from "@/lib/types";

export const predictionMarkets: PredictionMarket[] = [
  {
    platform: "Polymarket",
    question: "Largest company at the end of December 2026?",
    outcome: "Nvidia",
    probability: 71,
    probabilityDisplay: "71%",
    volumeDisplay: "$4.1m",
    url: "https://polymarket.com/event/largest-company-end-of-december-2026",
    liquidityNote: "Relatively high activity",
    snapshotAt: "2026-07-13",
  },
  {
    platform: "Kalshi",
    question: "Which AI company will have the best coding model at the end of 2026?",
    outcome: "Anthropic",
    probability: 63,
    probabilityDisplay: "63%",
    volumeDisplay: "$903k",
    url: "https://kalshi.com/markets/kxcodingmodel/best-ai-coding-model/kxcodingmodel-26dec",
    liquidityNote: "Meaningful activity",
    snapshotAt: "2026-07-13",
  },
  {
    platform: "Kalshi",
    question: "Will OpenAI achieve AGI before 2027?",
    outcome: "Yes",
    probability: 4.1,
    probabilityDisplay: "4.1%",
    volumeDisplay: "$848k",
    url: "https://kalshi.com/markets/kxoaiagi/openai-achieves-agi/oaiagi",
    liquidityNote: "Meaningful activity",
    snapshotAt: "2026-07-13",
  },
];

export const publicMarkets: PublicMarket[] = [
  {
    name: "Nvidia",
    ticker: "NVDA",
    relationship: "AI accelerators, networking and complete computing systems",
    assetClass: "Equity",
  },
  {
    name: "AMD",
    ticker: "AMD",
    relationship: "Alternative AI chips and high-core-count CPUs",
    assetClass: "Equity",
  },
  {
    name: "Broadcom",
    ticker: "AVGO",
    relationship: "Networking equipment and custom AI chips",
    assetClass: "Equity",
  },
  {
    name: "Vertiv",
    ticker: "VRT",
    relationship: "Data-centre power and cooling infrastructure",
    assetClass: "Equity",
  },
  {
    name: "TSMC",
    ticker: "TSM",
    relationship: "Manufacturing for many of the world’s advanced chips",
    assetClass: "Equity",
  },
  {
    name: "Intel",
    ticker: "INTC",
    relationship: "CPUs, accelerators and semiconductor manufacturing",
    assetClass: "Equity",
  },
];

export const articleSources: Source[] = [
  {
    title: "Dylan Patel on the infrastructure powering the AI revolution",
    publisher: "The Next Big Thing — YouTube",
    url: "https://www.youtube.com/watch?v=lHnxU9f-rwc",
    note: "Original 66-minute conversation",
  },
  ...predictionMarkets.map((market) => ({
    title: market.question,
    publisher: market.platform,
    url: market.url,
    note: `Market snapshot recorded 13 July 2026 (${market.probabilityDisplay})`,
  })),
];
