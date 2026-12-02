import { privacyMetadata } from "@/app/tienda/privacidad/page-metadata";
import { PrivacyHero } from "@/app/tienda/privacidad/privacidad-hero";
import { PrivacyNav } from "@/app/tienda/privacidad/privacidad-nav";
import { PrivacySections } from "@/app/tienda/privacidad/privacidad-sections";
export const metadata = privacyMetadata;
export default function PrivacyPage() {
  return (
    <div className="space-y-3">
      <PrivacyHero />
      <PrivacySections />
      <PrivacyNav />
    </div>
  );
}
