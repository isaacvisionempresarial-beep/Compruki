import type { RoutePlan } from "@/server/agent-central-types";
import { extractOrderNumber, extractSku } from "@/server/agent-central-route-plan-parse";
import { routeIntentFlags } from "@/server/agent-central-route-plan-rules-flags";

/** Plan por palabras clave. Sin OpenAI. */
export function planRouteFromRules(rawIntent: string): RoutePlan {
  const intent = rawIntent.trim(), lower = intent.toLocaleLowerCase("es"), sku = extractSku(intent), orderNumber = extractOrderNumber(intent);
  const { wantsInbox, wantsCrm, wantsOrders, wantsQuestions, opsOnly } = routeIntentFlags(lower, Boolean(orderNumber));
  return {
    wantsExplore: (!intent && !opsOnly) || /\b(busca|buscar|explora|producto|cat[aá]logo|shortlist|categor[ií]a)\b/i.test(lower) || (Boolean(sku) && !opsOnly),
    wantsMargin: /\b(margen|rentab|precio|escenario|analista|costo|ganancia)\b/i.test(lower) || (Boolean(sku) && !opsOnly && !wantsQuestions),
    wantsContent: /\b(contenido|borrador|anuncio|copy|creador|plantilla|texto\s+ficha)\b/i.test(lower) && !/\b(inbox|chat|conversa)\b/i.test(lower),
    wantsInbox, wantsCrm, wantsOrders, wantsQuestions, sku, orderNumber, focus: "", via: "reglas", costEstimateCop: 0,
  };
}
