import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { HeroArticle } from "@/components/HeroArticle";
import { NewsletterForm } from "@/components/NewsletterForm";
import { PredictionMarketCard } from "@/components/PredictionMarketCard";
import { getFeaturedArticle } from "@/lib/articles";
import { predictionMarkets } from "@/lib/markets";

const methodSteps = [
  ["01", "The conversation", "Identify the important conversation and strip away the repetition."],
  ["02", "The argument", "Reconstruct the guest’s central claim in plain language."],
  ["03", "The tension", "Compare the claim with current evidence, market expectations and the strongest counterargument."],
  ["04", "The markets", "Link to prediction markets and public assets connected to the debate."],
];

export default function HomePage() {
  const featured = getFeaturedArticle();

  return (
    <>
      <section className="home-hero shell">
        <div className="home-hero-title">
          <p className="eyebrow">Conversations <span>→</span> Arguments <span>→</span> Markets</p>
          <h1>Long-form ideas,<br /><em>tested against markets.</em></h1>
        </div>
        <div className="home-hero-intro">
          <p className="home-hero-description">
            We find the argument inside important conversations, test it against the evidence, and show where markets disagree.
          </p>
          <div className="hero-actions">
            <Link className="button" href={featured ? `/articles/${featured.slug}` : "/archive"}>
              Read this week’s analysis <ArrowRight />
            </Link>
            <Link className="text-link" href="/methodology">Our method <ArrowRight /></Link>
          </div>
        </div>
      </section>

      {featured && (
        <section className="section weekly-feature shell" id="this-week" aria-labelledby="featured-heading">
          <div className="section-heading ruled-heading">
            <p className="section-number">01</p>
            <div>
              <h2 id="featured-heading">This week’s conversation</h2>
              <p>One conversation. The argument that matters.</p>
            </div>
          </div>
          <HeroArticle
            article={featured}
            bannerImage="/images/ai-infrastructure-bottleneck-banner.png"
            bannerImageAlt="AI accelerator hardware connected to memory, optical networking, cooling and industrial power infrastructure"
          />
        </section>
      )}

      <section className="method-section" aria-labelledby="method-heading">
        <div className="shell method-intro">
          <p className="eyebrow inverse">Our method</p>
          <h2 id="method-heading">Not another<br />podcast summary.</h2>
          <p>Four moves turn a long conversation into an argument you can inspect.</p>
        </div>
        <div className="shell method-list">
          {methodSteps.map(([number, title, description]) => (
            <article className="method-step" key={number}>
              <p>{number}</p>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      {featured && (
        <section className="tension-feature" aria-labelledby="tension-heading">
          <div className="shell tension-layout">
            <div className="tension-intro">
              <p className="eyebrow">Ideas in tension</p>
              <h2 id="tension-heading">The useful part is where the stories disagree.</h2>
              <Link className="text-link" href={`/articles/${featured.slug}#where-the-argument-becomes-interesting`}>
                Examine the argument <ArrowRight />
              </Link>
            </div>
            <div className="tension-comparison">
              <article>
                <p className="tension-label">The argument</p>
                <p>Cheaper AI may lead companies to use far more of it.</p>
              </article>
              <article>
                <p className="tension-label">The common assumption</p>
                <p>Lower prices and greater efficiency should reduce total infrastructure spending.</p>
              </article>
              <article className="unresolved-question">
                <p className="tension-label">The unresolved question</p>
                <p>Will usage grow faster than the cost of AI falls?</p>
              </article>
            </div>
          </div>
        </section>
      )}

      <section className="section market-section shell" aria-labelledby="markets-heading">
        <div className="section-heading market-section-heading">
          <div>
            <p className="eyebrow">Market context · 13 July 2026</p>
            <h2 id="markets-heading">Three signals connected to the argument</h2>
          </div>
          <p>
            These prices are dated snapshots of participant expectations—not facts or forecasts.
          </p>
        </div>
        <div className="prediction-grid">
          {predictionMarkets.map((market) => <PredictionMarketCard market={market} key={market.url} />)}
        </div>
        <div className="archive-cta">
          <p>One analysis is published so far. More are in preparation.</p>
          <Link className="text-link" href="/archive">Browse the archive <ArrowRight /></Link>
        </div>
      </section>

      <section className="newsletter-section" id="newsletter" aria-labelledby="newsletter-heading">
        <div className="shell newsletter-inner">
          <div>
            <p className="eyebrow inverse">The weekly edition</p>
            <h2 id="newsletter-heading">One important conversation.<br />One testable argument.<br /><em>Every week.</em></h2>
          </div>
          <div>
            <p>Receive the latest analysis, the strongest counterargument and the markets connected to the discussion.</p>
            <NewsletterForm />
            <p className="newsletter-fineprint">No noise. Unsubscribe whenever you like.</p>
          </div>
        </div>
      </section>
    </>
  );
}
