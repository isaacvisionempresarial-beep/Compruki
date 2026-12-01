import type { Metadata } from "next";
import { conditionsDescription } from "@/app/tienda/condiciones/condiciones-content";
import { ConditionsDetail } from "@/app/tienda/condiciones/condiciones-detail";
import { ConditionsHero } from "@/app/tienda/condiciones/condiciones-hero";
import { ConditionsSummary } from "@/app/tienda/condiciones/condiciones-summary";

export const metadata: Metadata = {
  title: "Condiciones",
  description: conditionsDescription,
  robots: { index: false, follow: false },
  openGraph: { title: "Condiciones · COMPRUKI", description: conditionsDescription, url: "/tienda/condiciones" },
  twitter: { card: "summary_large_image", title: "Condiciones · COMPRUKI", description: conditionsDescription },
};

export default function ConditionsPage() {
  return (
    <div>
      <ConditionsHero />
      <ConditionsSummary />
      <ConditionsDetail />
    </div>
  );
}
