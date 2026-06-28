import Link from "next/link";
import { content, copyright, Locale, localPath } from "@/content/dreamnest";

type SiteFooterProps = {
  locale: Locale;
};

export function SiteFooter({ locale }: SiteFooterProps) {
  const copy = content[locale];

  return (
    <footer className="site-footer">
      <p>{copyright}</p>
      <nav aria-label="Footer navigation">
        <Link href={localPath(locale, "support")}>{copy.nav.support}</Link>
        <Link href={localPath(locale, "privacy")}>{copy.nav.privacy}</Link>
      </nav>
    </footer>
  );
}
