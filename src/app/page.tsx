import { MarketingPage } from "@/components/MarketingPage";
import { pageMetadata } from "@/components/metadata";

export const metadata = pageMetadata("en", "home");

export default function Home() {
  return <MarketingPage locale="en" />;
}
