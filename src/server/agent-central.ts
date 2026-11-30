import { formatCop } from "@/lib/format";
import {
  needsBuyerNoteReview,
  orderDetailSectionHref,
  readyToCollect,
  readyToDeliver,
  readyToDispatch,
  readyToPrepare,
  type StoreOrder,
} from "@/lib/store-order";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { buildTemplateDrafts, listPendingContentDrafts } from "@/server/agent-content";
import { searchLocalCatalog } from "@/server/agent-explorer";
import { calculateMargin, comparePriceScenarios } from "@/server/agent-tools";
import { previewContentDraftsAgainstCatalog, type CatalogFieldDiff } from "@/server/catalog-store";
import { listOrders } from "@/server/order-store";
import { listOpenFollowups } from "@/server/followups";
import { listOpenProductQuestions } from "@/server/product-questions";
import { getPilotTenantId } from "@/server/tenant";

export type RoutedAgent =
  | "AG-01"
  | "AG-02"
  | "AG-03"
  | "AG-04"
  | "AG-05"
  | "AG-06"
  | "AG-07"
  | "AG-11";

export type PendingApproval = {
  id: string;
  kind: "pedido" | "agente" | "borrador" | "pregunta" | "seguimiento";
  label: string;
  detail: string;
  href?: string;
  actionable?: boolean;
  /** Contenido a revisar antes de aprobar (borradores). */
  preview?: {
    title: string;
    body: string;
    cta: string;
    applyTarget: string;
    diffs: CatalogFieldDiff[];
    catalogError: string | null;
    fallbackTitle: string;
  };
  /** Pregunta de ficha (AG-05) pendiente de respuesta humana. */
  questionPreview?: {
    question: string;
    autoReply: string;
    sku: string;
  };
};

export type CentralRouteVia = "openai" | "reglas";

export type CentralRouteResult = {
  intent: string;
  openaiUsed: boolean;
  via: CentralRouteVia;
  costEstimateCop: number;
  agents: RoutedAgent[];
  summary: string[];
  pending: PendingApproval[];
  explorerCount: number;
  marginNote: string | null;
  draftChannels: string[];
  suggestedLinks: Array<{ label: string; href: string }>;
};

type RoutePlan = {
  wantsExplore: boolean;
  wantsMargin: boolean;
  wantsContent: boolean;
  wantsInbox: boolean;
  wantsCrm: boolean;
  wantsOrders: boolean;
  wantsQuestions: boolean;
  sku: string;
  orderNumber: string;
  focus: string;
  via: CentralRouteVia;
  costEstimateCop: number;
};

const routePreviewByIntent = new Map<string, CentralRouteResult>();

/** Evita volver a llamar al modelo al recargar `?intent=` tras Enrutar. */
export function rememberCentralRoute(result: CentralRouteResult) {
  const key = result.intent.trim().toLocaleLowerCase("es");
  if (!key || key === "(resumen general)") return;
  routePreviewByIntent.set(key, result);
}

export function getRememberedCentralRoute(rawIntent: string): CentralRouteResult | null {
  const key = rawIntent.trim().toLocaleLowerCase("es");
  if (!key) return null;
  return routePreviewByIntent.get(key) ?? null;
}

/** Solo tests. */
export function clearCentralRoutePreviewCache() {
  routePreviewByIntent.clear();
}

function authorLine(name: string | null) {
  return `Guardó ${name?.trim() || "el panel"}.`;
}

const AGENT_LABEL: Record<RoutedAgent, string> = {
  "AG-01": "Central",
  "AG-02": "Explorador",
  "AG-03": "Creador",
  "AG-04": "Analista",
  "AG-05": "Asesor",
  "AG-06": "Pedidos",
  "AG-07": "Clientes",
  "AG-11": "Bot WA",
};

/** Pedidos que AG-01 muestra en la bandeja (atención + colas de operación). */
export function pendingOrderApprovals(orders: StoreOrder[]): PendingApproval[] {
  const buyerNotes = orders
    .filter((order) => needsBuyerNoteReview(order))
    .slice(0, 8)
    .map((order) => ({
      id: `aviso-${order.id}`,
      kind: "pedido" as const,
      label: order.number,
      detail: `${order.customerName} · aviso del comprador sin leer (AG-07)`,
      href: orderDetailSectionHref(order.number, "pedido-entrega"),
      actionable: false,
    }));

  const attention = orders
    .filter((order) => order.status === "pendiente_confirmacion" || order.status === "incidencia")
    .slice(0, 8)
    .map((order) => ({
      id: order.id,
      kind: "pedido" as const,
      label: order.number,
      detail:
        order.status === "incidencia"
          ? `${order.customerName} · incidencia (AG-09)`
          : `${order.customerName} · pendiente de confirmación`,
      href:
        order.status === "incidencia"
          ? orderDetailSectionHref(order.number, "pedido-posventa")
          : orderDetailSectionHref(order.number, "pedido-herramientas"),
      actionable: false,
    }));

  const prepare = orders
    .filter((order) => readyToPrepare(order))
    .slice(0, 8)
    .map((order) => ({
      id: `prep-${order.id}`,
      kind: "pedido" as const,
      label: order.number,
      detail: `${order.customerName} · listo para preparar (AG-06) · no envía al proveedor`,
      href: orderDetailSectionHref(order.number, "pedido-preparar"),
      actionable: false,
    }));

  const dispatch = orders
    .filter((order) => readyToDispatch(order))
    .slice(0, 8)
    .map((order) => ({
      id: `desp-${order.id}`,
      kind: "pedido" as const,
      label: order.number,
      detail: `${order.customerName} · listo para despachar · a mano, sin guía Dropi`,
      href: orderDetailSectionHref(order.number, "pedido-herramientas"),
      actionable: false,
    }));

  const deliver = orders
    .filter((order) => readyToDeliver(order))
    .slice(0, 8)
    .map((order) => ({
      id: `ent-${order.id}`,
      kind: "pedido" as const,
      label: order.number,
      detail: `${order.customerName} · en transporte · anotar entrega a mano`,
      href: orderDetailSectionHref(order.number, "pedido-herramientas"),
      actionable: false,
    }));

  const collect = orders
    .filter((order) => readyToCollect(order))
    .slice(0, 8)
    .map((order) => ({
      id: `cob-${order.id}`,
      kind: "pedido" as const,
      label: order.number,
      detail: `${order.customerName} · entregado sin cobro anotado`,
      href: orderDetailSectionHref(order.number, "pedido-herramientas"),
      actionable: false,
    }));

  return [...buyerNotes, ...attention, ...prepare, ...dispatch, ...deliver, ...collect];
}

/** AG-01 · list_pending_approvals (pedidos + borradores + corridas + preguntas + seguimientos). */
export async function listPendingApprovals(): Promise<PendingApproval[]> {
  const [orders, agentItems, draftItems, questionItems, followupItems] = await Promise.all([
    listOrders(),
    listAwaitingAgentApprovals(),
    listPendingDraftApprovals(),
    listPendingQuestionApprovals(),
    listPendingFollowupApprovals(),
  ]);

  return [...pendingOrderApprovals(orders), ...draftItems, ...agentItems, ...questionItems, ...followupItems];
}

async function listPendingFollowupApprovals(): Promise<PendingApproval[]> {
  const tasks = await listOpenFollowups(12);
  return tasks.map((task) => ({
    id: task.id,
    kind: "seguimiento" as const,
    label: task.orderNumber || task.customerName || task.phone,
    detail: [
      task.customerName || "Sin nombre",
      task.note.slice(0, 120),
      "CRM · no enviado",
    ]
      .filter(Boolean)
      .join(" · "),
    href: "/panel/clientes",
    actionable: false,
  }));
}

async function listPendingQuestionApprovals(): Promise<PendingApproval[]> {
  const questions = await listOpenProductQuestions(20);
  return questions.map((item) => ({
    id: item.id,
    kind: "pregunta" as const,
    label: item.productSku,
    detail: `Pregunta de ficha · ${item.question.slice(0, 140)}`,
    href: `/panel/catalogo/${encodeURIComponent(item.productSku)}#preguntas-abiertas`,
    actionable: true,
    questionPreview: {
      question: item.question,
      autoReply: item.autoReply,
      sku: item.productSku,
    },
  }));
}

async function listPendingDraftApprovals(): Promise<PendingApproval[]> {
  const drafts = await listPendingContentDrafts(8);
  const comparisons = await previewContentDraftsAgainstCatalog(
    drafts.map((draft) => ({
      sku: draft.productSku,
      channel: draft.channel,
      title: draft.title,
      body: draft.body,
      cta: draft.cta,
    })),
  );

  return drafts.map((draft, index) => {
    const comparison = comparisons[index] ?? {
      error: `No encontré ${draft.productSku} en el catálogo local.`,
      diffs: [],
      applyTarget: "",
      fallbackTitle: "",
    };
    const changed = comparison.diffs.filter((diff) => diff.changed).length;
    return {
      id: draft.id,
      kind: "borrador" as const,
      label: `${draft.productSku} · ${draft.channel}`,
      detail: comparison.error
        ? `${authorLine(draft.authorName)} ${comparison.error}`
        : `${authorLine(draft.authorName)} Al aprobar se escribe en ${comparison.applyTarget}${
            changed > 0 ? ` · ${changed} campo(s) cambian` : " · sin cambios detectados"
          }.`,
      href: `/panel/agentes?sku=${encodeURIComponent(draft.productSku)}`,
      actionable: true,
      preview: {
        title: draft.title || "(sin título)",
        body: draft.body || "(sin cuerpo)",
        cta: draft.cta || "",
          applyTarget: comparison.applyTarget,
          diffs: comparison.diffs,
          catalogError: comparison.error,
          fallbackTitle: comparison.fallbackTitle,
        },
    };
  });
}

async function listAwaitingAgentApprovals(): Promise<PendingApproval[]> {
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const { data, error } = await supabase
      .from("agent_runs")
      .select("id, agent_id, summary, created_at")
      .eq("tenant_id", tenantId)
      .eq("status", "awaiting_approval")
      .order("created_at", { ascending: false })
      .limit(8);

    if (error || !data) return [];

    return data.map((row) => ({
      id: String(row.id),
      kind: "agente" as const,
      label: String(row.agent_id),
      detail: typeof row.summary === "string" && row.summary ? row.summary : "Corrida en espera de aprobación humana",
      href: "/panel/agentes#corridas",
      actionable: true,
    }));
  } catch {
    return [];
  }
}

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

async function resolveRoutePlan(rawIntent: string): Promise<RoutePlan> {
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

/**
 * AG-01 · route_task — OpenAI interpreta la intención si responde; si no, reglas.
 * Las tools (Explorador / Analista / Creador plantilla) siguen siendo locales.
 */
export async function routeTask(rawIntent: string): Promise<CentralRouteResult> {
  const intent = rawIntent.trim();
  const remembered = getRememberedCentralRoute(intent);
  if (remembered) return remembered;

  const plan = await resolveRoutePlan(intent);
  const sku = plan.sku;
  const orderNumber = plan.orderNumber;

  const agents: RoutedAgent[] = ["AG-01"];
  if (plan.wantsExplore) agents.push("AG-02");
  if (plan.wantsMargin) agents.push("AG-04");
  if (plan.wantsContent) agents.push("AG-03");
  if (plan.wantsQuestions) agents.push("AG-05");
  if (plan.wantsOrders) agents.push("AG-06");
  if (plan.wantsCrm || plan.wantsInbox) agents.push("AG-07");
  if (plan.wantsInbox) agents.push("AG-11");

  const uniqueAgents = [...new Set(agents)];
  const summary: string[] = [
    plan.via === "openai"
      ? "OpenAI interpretó la intención; datos y tools son locales (sin Dropi en vivo)."
      : "Recorrido con reglas y datos locales (OpenAI no respondió o no hay clave).",
    `Agentes señalados: ${uniqueAgents.map((id) => AGENT_LABEL[id]).join(", ")}.`,
  ];
  if (plan.focus) summary.push(`Lectura Central: ${plan.focus}`);

  let explorerCount = 0;
  let marginNote: string | null = null;
  let draftChannels: string[] = [];
  const suggestedLinks: Array<{ label: string; href: string }> = [
    { label: "Centro de agentes", href: "/panel/agentes" },
  ];

  if (uniqueAgents.includes("AG-02")) {
    const query = sku || intent;
    const explorer = await searchLocalCatalog(query, "");
    explorerCount = explorer.results.length;
    summary.push(
      explorerCount === 0
        ? "Explorador: sin coincidencias en el catálogo local."
        : `Explorador: ${piece(explorerCount, "producto", "productos")} en shortlist local (no es Dropi en vivo, no cambia el catálogo).`,
    );
    const params = new URLSearchParams();
    if (sku) params.set("q", sku);
    else if (intent) params.set("q", intent);
    suggestedLinks.push({ label: "Ver shortlist", href: `/panel/agentes?${params.toString()}` });
  }

  if (uniqueAgents.includes("AG-04")) {
    if (sku) {
      const [margins, scenarios] = await Promise.all([calculateMargin(sku), comparePriceScenarios(sku)]);
      const row = margins[0];
      const scenario = scenarios[0];
      if (row) {
        marginNote = `${row.sku}: margen estimado ${formatCop(row.margin)} sobre el precio de la ficha ${formatCop(row.price)}. No es dinero cobrado.`;
        summary.push(`Analista: ${marginNote}`);
        if (scenario) {
          const down = scenario.scenarios[0];
          const up = scenario.scenarios[2];
          if (down && up) {
            summary.push(
              `Escenarios ±10 %: ${formatCop(down.margin)} / ${formatCop(up.margin)} (lectura: no guarda el precio ni es utilidad realizada).`,
            );
          }
        }
      } else {
        summary.push(`Analista: no hay SKU ${sku} en el catálogo local.`);
      }
    } else {
      const margins = await calculateMargin();
      const positive = margins.filter((row) => row.margin > 0).length;
      summary.push(
        `Analista: ${margins.length} productos; ${positive} con margen estimado positivo de la ficha. No es dinero cobrado.`,
      );
    }
  }

  if (uniqueAgents.includes("AG-03")) {
    const targetSku = sku || (await searchLocalCatalog(intent, "")).results[0]?.sku || "";
    if (targetSku) {
      const packed = await buildTemplateDrafts(targetSku);
      draftChannels = packed?.drafts.map((draft) => draft.channel) ?? [];
      summary.push(
        draftChannels.length > 0
          ? `Creador: plantillas de ${targetSku} (${draftChannels.join(", ")}). No se guardaron ni se publicaron. El precio no cambió.`
          : `Creador: no se pudieron armar borradores para ${targetSku}.`,
      );
      suggestedLinks.push({
        label: `Plantillas ${targetSku}`,
        href: `/panel/agentes?sku=${encodeURIComponent(targetSku)}`,
      });
    } else {
      summary.push("Creador: indica un SKU para generar borradores plantilla.");
    }
  }

  if (plan.wantsInbox) {
    summary.push("Inbox/WhatsApp: abre el chat o el bot; Central no envía mensajes solo.");
    suggestedLinks.push({ label: "Abrir Inbox", href: "/panel/inbox" });
    suggestedLinks.push({ label: "Cola Bot", href: "/panel/inbox?f=bot" });
    suggestedLinks.push({ label: "WhatsApp / bot", href: "/panel/whatsapp" });
  }

  if (plan.wantsCrm) {
    summary.push("CRM: seguimientos en Clientes. Central no crea tareas solo.");
    suggestedLinks.push({ label: "Abrir Clientes", href: "/panel/clientes" });
  }

  if (plan.wantsOrders) {
    summary.push(
      orderNumber
        ? `Pedidos: revisa ${orderNumber} (preparar/lectura). Central no cambia el estado solo.`
        : "Pedidos: abre la lista o un pedido concreto. Central no despacha solo.",
    );
    if (orderNumber) {
      suggestedLinks.push({
        label: `Pedido ${orderNumber}`,
        href: orderDetailSectionHref(orderNumber, "pedido-preparar"),
      });
    } else {
      suggestedLinks.push({ label: "Abrir Pedidos", href: "/panel/pedidos" });
    }
  }

  if (plan.wantsQuestions) {
    const openQuestions = await listOpenProductQuestions(8);
    const forSku = sku ? openQuestions.filter((item) => item.productSku === sku) : openQuestions;
    summary.push(
      forSku.length > 0
        ? `Preguntas de ficha: ${forSku.length} abiertas${sku ? ` en ${sku}` : ""}. Usa Generar borrador IA (AG-05).`
        : sku
          ? `Preguntas de ficha: no hay abiertas en ${sku}.`
          : "Preguntas de ficha: revisa Pendientes humanos o la ficha del SKU.",
    );
    suggestedLinks.push({ label: "Pendientes humanos", href: "/panel/agentes#pendientes-humanos" });
    if (sku) {
      suggestedLinks.push({
        label: `Ficha ${sku}`,
        href: `/panel/catalogo/${encodeURIComponent(sku)}#preguntas-abiertas`,
      });
    } else if (forSku[0]) {
      suggestedLinks.push({
        label: `Ficha ${forSku[0].productSku}`,
        href: `/panel/catalogo/${encodeURIComponent(forSku[0].productSku)}#preguntas-abiertas`,
      });
    }
  }

  const pending = await listPendingApprovals();
  if (pending.length > 0) {
    const pedidos = pending.filter((item) => item.kind === "pedido").length;
    const borradores = pending.filter((item) => item.kind === "borrador").length;
    const corridas = pending.filter((item) => item.kind === "agente").length;
    const preguntas = pending.filter((item) => item.kind === "pregunta").length;
    const seguimientos = pending.filter((item) => item.kind === "seguimiento").length;
    const parts = [
      piece(pedidos, "pedido", "pedidos"),
      piece(borradores, "borrador", "borradores"),
      piece(corridas, "corrida", "corridas"),
      piece(preguntas, "pregunta", "preguntas"),
      piece(seguimientos, "seguimiento", "seguimientos"),
    ].filter(Boolean);
    summary.push(`Pendientes humanos: ${parts.join(", ")}.`);
  } else {
    summary.push("Pendientes humanos: no hay pedidos, borradores, corridas ni preguntas en espera.");
  }

  const result: CentralRouteResult = {
    intent: intent || "(resumen general)",
    openaiUsed: plan.via === "openai",
    via: plan.via,
    costEstimateCop: plan.costEstimateCop,
    agents: uniqueAgents,
    summary,
    pending,
    explorerCount,
    marginNote,
    draftChannels,
    suggestedLinks,
  };
  rememberCentralRoute(result);
  return result;
}
