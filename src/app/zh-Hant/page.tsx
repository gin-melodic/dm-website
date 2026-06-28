import { MarketingPage } from "@/components/MarketingPage";
import { pageMetadata } from "@/components/metadata";

export const metadata = pageMetadata("zh-Hant", "home");

export default function TraditionalChineseHome() {
  return <MarketingPage locale="zh-Hant" />;
}
