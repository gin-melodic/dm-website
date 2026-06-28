import { pageMetadata } from "@/components/metadata";
import { SupportPage } from "@/components/SupportPage";

export const metadata = pageMetadata("zh-Hant", "support");

export default function TraditionalChineseSupport() {
  return <SupportPage locale="zh-Hant" />;
}
