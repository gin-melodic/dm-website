import Link from "next/link";
import { content, Locale, localPath } from "@/content/dreamnest";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

type MarketingPageProps = {
  locale: Locale;
};

export function MarketingPage({ locale }: MarketingPageProps) {
  const copy = content[locale];

  return (
    <>
      <SiteHeader locale={locale} page="home" />
      <main lang={copy.htmlLang}>
        <section className="hero shell">
          <div className="hero-copy">
            <p className="eyebrow">{copy.marketing.eyebrow}</p>
            <h1>{copy.productName}</h1>
            <p className="hero-text">{copy.marketing.hero}</p>
            <div className="button-row">
              <Link className="button primary" href={localPath(locale, "support")}>
                {copy.cta.support}
              </Link>
              <Link className="button secondary" href={localPath(locale, "privacy")}>
                {copy.cta.privacy}
              </Link>
            </div>
          </div>
          <div className="journal-preview" aria-label={copy.promoText}>
            <div className="preview-topline">
              <span>{copy.marketing.preview.label}</span>
              <span className="preview-date">06.28</span>
            </div>
            <h2>{copy.marketing.preview.title}</h2>
            <p className="preview-emotion">{copy.marketing.preview.emotion}</p>
            <div className="symbol-list">
              {copy.marketing.preview.symbols.map((symbol) => (
                <span key={symbol}>{symbol}</span>
              ))}
            </div>
            <p className="preview-reflection">{copy.marketing.preview.reflection}</p>
          </div>
        </section>

        <section className="features shell" aria-labelledby="feature-heading">
          <div className="section-heading">
            <p className="eyebrow">{copy.subtitle}</p>
            <h2 id="feature-heading">{copy.marketing.featureHeading}</h2>
            <p>{copy.marketing.featureLead}</p>
          </div>
          <div className="feature-grid">
            {copy.marketing.features.map((feature) => (
              <article className="feature-card" key={feature.title}>
                <p>{feature.title}</p>
                <h3>{feature.kicker}</h3>
                <span>{feature.body}</span>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
