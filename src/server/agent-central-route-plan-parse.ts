import type { RoutePlan } from "@/server/agent-central-types";

export function extractSku(intent: string) {
  return intent.toUpperCase().match(/\b[A-Z0-9]+(?:-[A-Z0-9]+)+\b/)?.[0] ?? "";
}

export function extractOrderNumber(intent: string) {
  const match = intent.toUpperCase().match(/\b(?:PED|P|ORD)[- ]?\d{1,8}\b/);
  return match?.[0]?.replace(/\s+/g, "") ?? "";
}

function scrubRouteFocus(text: string) {
  return text
    .replace(/\bDropi\b/gi, "")
    .replace(/\bOpenAI\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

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

export function planHasWork(plan: Pick<
  RoutePlan,
  | "wantsExplore"
  | "wantsMargin"
  | "wantsContent"
  | "wantsInbox"
  | "wantsCrm"
  | "wantsOrders"
  | "wantsQuestions"
>) {
  return (
    plan.wantsExplore ||
    plan.wantsMargin ||
    plan.wantsContent ||
    plan.wantsInbox ||
    plan.wantsCrm ||
    plan.wantsOrders ||
    plan.wantsQuestions
  );
}