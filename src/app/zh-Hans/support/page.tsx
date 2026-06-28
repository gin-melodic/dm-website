import { pageMetadata } from "@/components/metadata";
import { SupportPage } from "@/components/SupportPage";

export const metadata = pageMetadata("zh-Hans", "support");

export default function SimplifiedChineseSupport() {
  return <SupportPage locale="zh-Hans" />;
}
