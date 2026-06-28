import { content, Locale } from "@/content/dreamnest";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

type PrivacyPageProps = {
  locale: Locale;
};

export function PrivacyPage({ locale }: PrivacyPageProps) {
  const copy = content[locale];

  return (
    <>
      <SiteHeader locale={locale} page="privacy" />
      <main className="shell document-page" lang={copy.htmlLang}>
        <section className="document-hero">
          <p className="eyebrow">{copy.productName}</p>
          <h1>{copy.privacy.title}</h1>
          <p>{copy.privacy.lead}</p>
        </section>

        <section className="policy-list" aria-label={copy.privacy.title}>
          {copy.privacy.sections.map((section) => (
            <article className="policy-section" key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </article>
          ))}
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
