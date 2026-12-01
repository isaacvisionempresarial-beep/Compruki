import type { Metadata } from "next";
import { ProfitabilityScreen } from "@/components/panel/profitability-screen";
import { getAnalystReadingPreview, getAnalystToolkit } from "@/server/agent-tools";
import { listProducts } from "@/server/catalog-store";
import { listOrders } from "@/server/order-store";
import { hasPermission, requirePanelAccess } from "@/server/panel-auth";
import { parseProfitabilityParams, type ProfitabilitySearchParams } from "@/app/panel/rentabilidad/page-params";

export const metadata: Metadata = {
  title: "Rentabilidad",
  description:
    "Margen estimado y utilidad realizada por producto y período. El margen no es dinero cobrado. Dropi no está conectado.",
};

export const dynamic = "force-dynamic";

export default async function ProfitabilityPage({ searchParams }: { searchParams: Promise<ProfitabilitySearchParams> }) {
  const { today, marginSku, showReading, agentError } = parseProfitabilityParams(await searchParams);

  const [products, orders, access, analyst] = await Promise.all([
    listProducts(),
    listOrders(),
    requirePanelAccess(),
    getAnalystToolkit(),
  ]);
  const reading = showReading ? getAnalystReadingPreview(marginSku || undefined) : null;

  return (
    <ProfitabilityScreen
      products={products}
      orders={orders}
      today={today}
      canManageOrderMoney={hasPermission(access, "orders_money")}
      analystReading={reading}
      analystMarginSku={marginSku}
      analystError={agentError}
      analystOrders={analyst.orders}
    />
  );
}
