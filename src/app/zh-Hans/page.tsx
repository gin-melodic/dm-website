import { MarketingPage } from "@/components/MarketingPage";
import { pageMetadata } from "@/components/metadata";

export const metadata = pageMetadata("zh-Hans", "home");

export default function SimplifiedChineseHome() {
  return <MarketingPage locale="zh-Hans" />;
}
