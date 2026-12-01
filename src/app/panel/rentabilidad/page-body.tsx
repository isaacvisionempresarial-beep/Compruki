import { ProfitabilityScreen } from "@/components/panel/profitability-screen";
import { getAnalystReadingPreview, getAnalystToolkit } from "@/server/agent-tools";
import { listProducts } from "@/server/catalog-store";
import { listOrders } from "@/server/order-store";
import { hasPermission, requirePanelAccess } from "@/server/panel-auth";
import { parseProfitabilityParams, type ProfitabilitySearchParams } from "@/app/panel/rentabilidad/page-params";

export async function renderProfitabilityPage(searchParams: ProfitabilitySearchParams) {
  const { today, marginSku, showReading, agentError } = parseProfitabilityParams(searchParams);

  const [products, orders, access, analyst] = await Promise.all([listProducts(), listOrders(), requirePanelAccess(), getAnalystToolkit()]);
  const reading = showReading ? getAnalystReadingPreview(marginSku || undefined) : null;

  return (
    <ProfitabilityScreen
      products={products} orders={orders} today={today} canManageOrderMoney={hasPermission(access, "orders_money")}
      analystReading={reading} analystMarginSku={marginSku}
      analystError={agentError} analystOrders={analyst.orders}
    />
  );
}
