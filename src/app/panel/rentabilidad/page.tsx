import type { Metadata } from "next";
import { renderProfitabilityPage } from "@/app/panel/rentabilidad/page-body";
import type { ProfitabilitySearchParams } from "@/app/panel/rentabilidad/page-params";

export const metadata: Metadata = {
  title: "Rentabilidad",
  description: "Margen estimado y utilidad realizada por producto y período. El margen no es dinero cobrado. Dropi no está conectado.",
};

export const dynamic = "force-dynamic";

export default async function ProfitabilityPage({ searchParams }: { searchParams: Promise<ProfitabilitySearchParams> }) {
  return renderProfitabilityPage(await searchParams);
}
