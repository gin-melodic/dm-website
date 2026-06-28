import { pageMetadata } from "@/components/metadata";
import { PrivacyPage } from "@/components/PrivacyPage";

export const metadata = pageMetadata("zh-Hant", "privacy");

export default function TraditionalChinesePrivacy() {
  return <PrivacyPage locale="zh-Hant" />;
}
