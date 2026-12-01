import type { RoutePlan } from "@/server/agent-central-types";
import { extractOrderNumber, extractSku } from "@/server/agent-central-route-plan-parse";

/** Plan por palabras clave. Sin OpenAI. */
export function planRouteFromRules(rawIntent: string): RoutePlan {
  const intent = rawIntent.trim();
  const lower = intent.toLocaleLowerCase("es");
  const sku = extractSku(intent);
  const orderNumber = extractOrderNumber(intent);
  const wantsInbox =
    /\b(inbox|chat|conversa|whatsapp|mensaje|bot\b|ag-?11|retoma|handoff)\b/i.test(lower);
  const wantsCrm =
    /\b(cliente|crm|seguimiento|pipeline|ag-?07|follow.?up)\b/i.test(lower);
  const wantsOrders =
    /\b(pedido|preparar|paquete|despacho|entrega|ag-?06)\b/i.test(lower) || Boolean(orderNumber);
  const wantsQuestions =
    /\b(pregunta|duda|asesor|ag-?05|anotar.*(ficha|respuesta))\b/i.test(lower);
  const opsOnly = wantsInbox || wantsCrm || wantsOrders || wantsQuestions;
  return {
    wantsExplore:
      (!intent && !opsOnly) ||
      /\b(busca|buscar|explora|producto|cat[aá]logo|shortlist|categor[ií]a)\b/i.test(lower) ||
      (Boolean(sku) && !opsOnly),
    wantsMargin:
      /\b(margen|rentab|precio|escenario|analista|costo|ganancia)\b/i.test(lower) ||
      (Boolean(sku) && !opsOnly && !wantsQuestions),
    wantsContent:
      /\b(contenido|borrador|anuncio|copy|creador|plantilla|texto\s+ficha)\b/i.test(lower) &&
      !/\b(inbox|chat|conversa)\b/i.test(lower),
    wantsInbox,
    wantsCrm,
    wantsOrders,
    wantsQuestions,
    sku,
    orderNumber,
    focus: "",
    via: "reglas",
    costEstimateCop: 0,
  };
}