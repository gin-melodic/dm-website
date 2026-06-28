import { pageMetadata } from "@/components/metadata";
import { PrivacyPage } from "@/components/PrivacyPage";

export const metadata = pageMetadata("zh-Hans", "privacy");

export default function SimplifiedChinesePrivacy() {
  return <PrivacyPage locale="zh-Hans" />;
}
