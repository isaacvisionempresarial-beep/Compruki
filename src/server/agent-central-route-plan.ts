import type { RoutePlan } from "@/server/agent-central-types";

/** Plan de enrutado Central (reglas + OpenAI). */

function piece(count: number, one: string, many: string) {
  if (count === 0) return "";
  return `${count} ${count === 1 ? one : many}`;
}

function extractSku(intent: string) {
  return intent.toUpperCase().match(/\b[A-Z0-9]+(?:-[A-Z0-9]+)+\b/)?.[0] ?? "";
}

function extractOrderNumber(intent: string) {
  const match = intent.toUpperCase().match(/\b(?:PED|P|ORD)[- ]?\d{1,8}\b/);
  return match?.[0]?.replace(/\s+/g, "") ?? "";
}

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

function scrubRouteFocus(text: string) {
  return text
    .replace(/\bDropi\b/gi, "")
    .replace(/\bOpenAI\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

function planHasWork(plan: Pick<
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

export async function resolveRoutePlan(rawIntent: string): Promise<RoutePlan> {
  const rules = planRouteFromRules(rawIntent);
  const { openAIKeyConfigured } = await import("@/server/openai-client");
  if (!openAIKeyConfigured()) return rules;

  try {
    const { chatJsonCompletion } = await import("@/server/openai-client");
    const system = [
      "Eres COMPRUKI Central (panel dueño, Colombia).",
      "Devuelve SOLO JSON: {explore:boolean, margin:boolean, content:boolean, inbox:boolean, crm:boolean, orders:boolean, questions:boolean, sku:string, order:string, focus:string}.",
      "explore=catálogo local; margin=rentabilidad; content=borradores ficha/anuncio/copy.",
      "inbox=Inbox/WhatsApp/bot; crm=clientes/seguimientos; orders=pedidos/preparar; questions=preguntas de ficha AG-05.",
      "sku solo si aparece un código tipo ABC-DEF-01; order solo si hay PED-… o P-…; si no, \"\".",
      "focus: una frase corta en español colombiano. Sin Dropi ni OpenAI.",
      "Si la consulta es vaga, activa explore. Puedes activar varias banderas. No ejecutes acciones: solo enruta.",
    ].join(" ");
    const completion = await chatJsonCompletion({
      system,
      user: JSON.stringify({ intent: rawIntent.trim() || "(resumen general)" }),
      maxTokens: 280,
    });
    if (!completion.ok) return rules;
    const parsed = parseOpenAIRoutePlan(completion.text, rules.sku, rules.orderNumber);
    if (!parsed) return rules;
    // Si el modelo apaga todo, caemos a reglas (con el focus del modelo).
    if (!planHasWork(parsed)) {
      return { ...rules, via: "openai", costEstimateCop: completion.costEstimateCop, focus: parsed.focus };
    }
    return { ...parsed, via: "openai", costEstimateCop: completion.costEstimateCop };
  } catch {
    return rules;
  }
}


