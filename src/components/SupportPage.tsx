import { content, Locale, supportEmail } from "@/content/dreamnest";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

type SupportPageProps = {
  locale: Locale;
};

export function SupportPage({ locale }: SupportPageProps) {
  const copy = content[locale];

  return (
    <>
      <SiteHeader locale={locale} page="support" />
      <main className="shell document-page" lang={copy.htmlLang}>
        <section className="document-hero">
          <p className="eyebrow">{copy.productName}</p>
          <h1>{copy.support.title}</h1>
          <p>{copy.support.lead}</p>
        </section>

        <section className="content-panel" aria-labelledby="faq-heading">
          <h2 id="faq-heading">{copy.support.faqHeading}</h2>
          <div className="faq-list">
            {copy.support.faqs.map((faq) => (
              <article key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-band" aria-labelledby="contact-heading">
          <h2 id="contact-heading">{copy.support.contactHeading}</h2>
          <p>{copy.support.contact}</p>
          <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
