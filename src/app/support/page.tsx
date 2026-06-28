import { pageMetadata } from "@/components/metadata";
import { SupportPage } from "@/components/SupportPage";

export const metadata = pageMetadata("en", "support");

export default function Support() {
  return <SupportPage locale="en" />;
}
