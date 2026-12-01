import type { Metadata } from "next";
import { privacyDescription } from "@/app/tienda/privacidad/privacidad-content";
import { PrivacyHero } from "@/app/tienda/privacidad/privacidad-hero";
import { PrivacyNav } from "@/app/tienda/privacidad/privacidad-nav";
import { PrivacySections } from "@/app/tienda/privacidad/privacidad-sections";

export const metadata: Metadata = {
  title: "Privacidad",
  description: privacyDescription,
  robots: { index: false, follow: false },
  openGraph: { title: "Privacidad · COMPRUKI", description: privacyDescription, url: "/tienda/privacidad" },
  twitter: { card: "summary_large_image", title: "Privacidad · COMPRUKI", description: privacyDescription },
};

export default function PrivacyPage() {
  return (
    <div className="space-y-3">
      <PrivacyHero />

      <PrivacySections />
      <PrivacyNav />
    </div>
  );
}
