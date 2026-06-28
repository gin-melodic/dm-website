import type { Metadata } from "next";
import { baseUrl, canonicalPath, content, Locale, locales, PageKind, localPath } from "@/content/dreamnest";

export function pageMetadata(locale: Locale, page: PageKind): Metadata {
  const pageContent = content[locale];
  const meta = pageContent.meta[page];
  const url = canonicalPath(locale, page);
  const languages = Object.fromEntries(
    locales.map((availableLocale) => [
      content[availableLocale].htmlLang,
      localPath(availableLocale, page)
    ])
  );

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: url,
      languages
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url,
      siteName: pageContent.productName,
      locale: pageContent.htmlLang,
      type: "website"
    },
    twitter: {
      card: "summary",
      title: meta.title,
      description: meta.description
    },
    metadataBase: new URL(baseUrl)
  };
}
