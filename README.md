# What I Crammed Today

An editorial Next.js publication that turns important podcasts and long-form interviews into clear arguments, tests them against evidence and competing narratives, and connects them to timestamped prediction-market and public-market context.

The first edition contains the Dylan Patel analysis, a searchable archive, methodology and about pages, RSS, a sitemap, structured article data, generated social cards, and an optional newsletter and analytics integration.

## Prerequisites

- Node.js 20.9 or newer (Node.js 22 LTS is recommended)
- npm 10 or newer
- A current web browser

No database, paid API or authentication service is required.

## Install and run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

On Windows PowerShell, copy the environment file with:

```powershell
Copy-Item .env.example .env.local
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks and production build

```bash
npm run typecheck
npm run lint
npm run build
npm start
```

The article pages and editorial pages are statically generated. The archive search uses URL query parameters and server rendering, so it does not add a client-side search library.

## Deploy to Vercel

1. Push the project to a Git repository.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Keep the detected framework preset as **Next.js**.
4. Add the environment variables described below if needed.
5. Deploy.
6. Set `NEXT_PUBLIC_SITE_URL` to the production origin and redeploy so canonical URLs, RSS and sitemap entries use the correct domain.

Vercel will run `npm run build` automatically.

## Add a new MDX article

1. Copy `content/articles/jevons-paradox-ai-buildout.mdx`.
2. Rename the copy to a short kebab-case slug, such as `energy-demand-data-centres.mdx`.
3. Change every frontmatter value. The `slug` must match the intended URL and must be unique.
4. Add a landscape image to `public/images/` and reference it with an absolute public path such as `/images/energy-demand-data-centres.jpg`.
5. Write the article below the closing `---` frontmatter line.
6. Set `draft: false` when the article is ready to publish.
7. Run all three quality checks before publishing.

Required frontmatter:

```yaml
---
title: "Article title"
subtitle: "A clear description of the argument."
slug: "article-slug"
publishedAt: "2026-07-13"
updatedAt: "2026-07-13"
category: "AI Infrastructure"
tags:
  - AI
featured: false
draft: true
readTime: "8 min"
heroImage: "/images/article-image.jpg"
heroImageAlt: "Specific, descriptive alternative text"
marketSnapshotAt: "2026-07-13"
episode:
  title: "Original episode title"
  show: "Podcast name"
  guest: "Guest name"
  youtubeUrl: "https://www.youtube.com/watch?v=..."
  duration: "60 minutes"
---
```

Dates use `YYYY-MM-DD`. If historical data or wording changes materially, update `updatedAt`. Never replace a historical market probability with a current one without also changing the snapshot date and the article’s updated date.

The reusable MDX components available inside an article are:

- `<ThesisBox>` for the central argument
- `<SpeakerClaim>` for statements attributed to the guest
- `<EvidenceNote>` for observable or sourced evidence
- `<EditorialNote>` for the publication’s interpretation
- `<TensionTable>` for thesis/evidence/unresolved-question comparisons
- `<ArticlePredictionMarkets>` for the locally stored article markets
- `<RelatedPublicMarkets>` for related public assets
- `<SourceList>` for the full source list
- `<JevonsCalculator>` for the cost-versus-usage illustration
- `<AIInfrastructureMap>` for the interactive stack explainer
- `<AITaskFlow>` for the infrastructure behind an agent request
- `<CompanyExplorer>` for source-labelled company context

## Add or update prediction-market cards

Prediction-market snapshots live in `lib/markets.ts` as typed `PredictionMarket` objects. Each entry requires:

- platform
- question
- leading outcome
- `probabilityDisplay`
- snapshot date
- a direct external source URL

Add volume only when it is known. Add an honest liquidity note to thin or uncertain markets. The numeric `probability` field is optional; `probabilityDisplay` is what readers see.

To update a historical article:

1. Decide whether the old snapshot should remain as part of the historical record. Usually it should.
2. If creating a new snapshot, record its new date explicitly.
3. Update the article’s `marketSnapshotAt` and `updatedAt` fields.
4. Check that every probability still displays its platform, snapshot date and source link.

The homepage and article currently render the three entries in `predictionMarkets`. Keep this selection small and exclude markets with immaterial liquidity.

## Add a valid platform or asset link

Public assets in `lib/markets.ts` intentionally have no buttons by default. A button renders only when `platformUrl` is explicitly supplied:

```ts
{
  name: "Example",
  ticker: "EXM",
  relationship: "Why this asset is relevant",
  assetClass: "Equity",
  platformUrl: "https://example.com/verified-asset-page",
  platformLabel: "See market details",
}
```

Use only a verified public URL. Do not construct or guess deep links. Keep labels neutral: “Explore asset” or “See market details”.

## Connect the newsletter form

Set this value in `.env.local` and in the Vercel project settings:

```bash
NEXT_PUBLIC_NEWSLETTER_URL=https://your-provider.example/subscribe
```

The endpoint must accept a `POST` field named `email`. With a URL configured, a valid submission opens the provider’s secure response in a new tab. Without one, the form clearly says that signup is not connected; it never shows a fake success message.

If the provider requires a different field name, hidden list identifier or first-party API route, update `components/NewsletterForm.tsx` and test the provider’s documented flow.

## Optional analytics

No analytics load by default. To enable the included privacy-friendly Plausible script, set:

```bash
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=whaticrammedtoday.com
```

Review the privacy notice and consent requirements for the publication’s jurisdiction before enabling any analytics or subscriber collection.

## Project structure

```text
app/                 Routes, metadata, feed, sitemap and global styles
components/          Reusable editorial and interactive components
content/articles/    One local MDX file per article
lib/                 Article loader, types, formatting and local market snapshots
public/images/       Local editorial imagery
```

## Content and market-data policy

- Prediction-market values are static historical snapshots, not live data.
- Prices are signals, not facts.
- Speaker claims, evidence, editorial interpretation and market signals use distinct visual treatments.
- Related public assets provide context and are not recommendations.
- External links should be checked before every publication.
