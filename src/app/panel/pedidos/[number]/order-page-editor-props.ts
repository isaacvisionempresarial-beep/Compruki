import type { OrderEditorProps } from "@/components/panel/order-editor-screen-props";
import { hasPermission } from "@/server/panel-auth";
import type { loadOrderPageData } from "@/app/panel/pedidos/[number]/order-page-load";
import type { resolveOrderPageAgentPreviews } from "@/app/panel/pedidos/[number]/order-page-agent-previews";

type OrderPageData = Awaited<ReturnType<typeof loadOrderPageData>>;
type OrderPagePreviews = ReturnType<typeof resolveOrderPageAgentPreviews>;

export function buildOrderPageEditorProps(
  order: OrderPageData["orders"][number],
  data: OrderPageData,
  previews: OrderPagePreviews,
  query: { seguimiento?: string; seguimientoError?: string },
): OrderEditorProps {
  return {
    order,
    orders: data.orders,
    products: data.products,
    sizeGuides: data.sizeGuides,
    priceGuides: data.priceGuides,
    costGuides: data.costGuides,
    canManageOrderMoney: hasPermission(data.access, "orders_money"),
    orderReading: previews.reading,
    orderReadingEnabled: data.policy06.ok,
    orderReadingError: !previews.prepareFocused ? previews.ag06Error : null,
    orderPrepare: previews.prepare,
    orderPrepareEnabled: data.policy06.ok,
    orderPrepareError: previews.prepareFocused ? previews.ag06Error : null,
    customerDraft: previews.customerDraft,
    customerDraftEnabled: data.policy07.ok,
    customerDraftError: previews.agent === "AG-07" ? previews.agentError : null,
    supportDraft: previews.supportDraft,
    supportDraftEnabled: data.policy09.ok,
    supportDraftError: previews.agent === "AG-09" ? previews.agentError : null,
    followupFlash: query.seguimiento === "1",
    followupError: query.seguimientoError?.trim() || null,
  };
}
