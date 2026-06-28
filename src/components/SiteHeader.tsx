import Link from "next/link";
import { content, Locale, locales, localPath, PageKind } from "@/content/dreamnest";

type SiteHeaderProps = {
  locale: Locale;
  page: PageKind;
};

export function SiteHeader({ locale, page }: SiteHeaderProps) {
  const copy = content[locale];

  return (
    <header className="site-header">
      <Link className="brand" href={localPath(locale)}>
        <span className="brand-mark" aria-hidden="true">
          DN
        </span>
        <span>{copy.productName}</span>
      </Link>
      <nav className="nav-links" aria-label="Primary navigation">
        <Link href={localPath(locale, "support")}>{copy.nav.support}</Link>
        <Link href={localPath(locale, "privacy")}>{copy.nav.privacy}</Link>
      </nav>
      <nav className="language-links" aria-label="Language navigation">
        {locales.map((availableLocale) => (
          <Link
            key={availableLocale}
            className={availableLocale === locale ? "active" : undefined}
            href={localPath(availableLocale, page)}
            hrefLang={content[availableLocale].htmlLang}
          >
            {availableLocale === "en" ? "EN" : availableLocale === "zh-Hant" ? "繁" : "简"}
          </Link>
        ))}
      </nav>
    </header>
  );
}
