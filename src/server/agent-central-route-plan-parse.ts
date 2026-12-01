import type { RoutePlan } from "@/server/agent-central-types";
import {
  extractOrderNumber,
  extractSku,
  scrubRouteFocus,
} from "@/server/agent-central-route-plan-extract";

export {
  extractOrderNumber,
  extractSku,
  planHasWork,
} from "@/server/agent-central-route-plan-extract";

/** Interpreta JSON de OpenAI para el plan de enrutado. */
export function parseOpenAIRoutePlan(
  raw: string,
  fallbackSku: string,
  fallbackOrder = "",
): Omit<RoutePlan, "via" | "costEstimateCop"> | null {
  try {
    const data = JSON.parse(raw) as Record<string, unknown>;
    const skuRaw = typeof data.sku === "string" ? data.sku.trim().toUpperCase() : "";
    const sku = extractSku(skuRaw) || (skuRaw.match(/^[A-Z0-9]+(?:-[A-Z0-9]+)+$/) ? skuRaw : "") || fallbackSku;
    const orderRaw = typeof data.order === "string" ? data.order.trim().toUpperCase() : "";
    const orderNumber = extractOrderNumber(orderRaw) || extractOrderNumber(fallbackOrder) || fallbackOrder;
    const focus = scrubRouteFocus(typeof data.focus === "string" ? data.focus : "").slice(0, 160);
    return {
      wantsExplore: Boolean(data.explore),
      wantsMargin: Boolean(data.margin),
      wantsContent: Boolean(data.content),
      wantsInbox: Boolean(data.inbox),
      wantsCrm: Boolean(data.crm),
      wantsOrders: Boolean(data.orders),
      wantsQuestions: Boolean(data.questions),
      sku,
      orderNumber,
      focus,
    };
  } catch {
    return null;
  }
}
