import {
  needsBuyerNoteReview,
  orderDetailSectionHref,
  readyToCollect,
  readyToDeliver,
  readyToDispatch,
  readyToPrepare,
  type StoreOrder,
} from "@/lib/store-order";
import { listPendingContentDrafts } from "@/server/agent-content";
import { previewContentDraftsAgainstCatalog } from "@/server/catalog-store";
import { listOrders } from "@/server/order-store";
import { listOpenFollowups } from "@/server/followups";
import { listOpenProductQuestions } from "@/server/product-questions";
import { authorLine, type PendingApproval } from "@/server/agent-central-types";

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

/** AG-01 · list_pending_approvals (pedidos + borradores + preguntas + seguimientos). */
export async function listPendingApprovals(): Promise<PendingApproval[]> {
  const [orders, draftItems, questionItems, followupItems] = await Promise.all([
    listOrders(),
    listPendingDraftApprovals(),
    listPendingQuestionApprovals(),
    listPendingFollowupApprovals(),
  ]);

  return [...pendingOrderApprovals(orders), ...draftItems, ...questionItems, ...followupItems];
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
