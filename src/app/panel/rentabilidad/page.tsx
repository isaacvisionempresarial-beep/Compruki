import type { Metadata } from "next";
import { ProfitabilityScreen } from "@/components/panel/profitability-screen";
import { bogotaNow } from "@/lib/catalog";
import { getAnalystReadingPreview, getAnalystToolkit } from "@/server/agent-tools";
import { listProducts } from "@/server/catalog-store";
import { listOrders } from "@/server/order-store";
import { hasPermission, requirePanelAccess } from "@/server/panel-auth";

export const metadata: Metadata = {
  title: "Rentabilidad",
  description:
    "Margen estimado y utilidad realizada por producto y período. El margen no es dinero cobrado. Dropi no está conectado.",
};

export const dynamic = "force-dynamic";

export default async function ProfitabilityPage({
  searchParams,
}: {
  searchParams: Promise<{ marginSku?: string; lectura?: string; agente?: string; agenteError?: string }>;
}) {
  const params = await searchParams;
  const today = bogotaNow().slice(0, 10);
  const marginSku = (params.marginSku ?? "").trim().toUpperCase();
  const showReading = params.lectura === "1" || Boolean(marginSku);
  const agentError = params.agenteError?.trim() || null;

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
