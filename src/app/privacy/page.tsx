import { pageMetadata } from "@/components/metadata";
import { PrivacyPage } from "@/components/PrivacyPage";

export const metadata = pageMetadata("en", "privacy");

export default function Privacy() {
  return <PrivacyPage locale="en" />;
}
