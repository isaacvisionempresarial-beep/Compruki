import { STATUS_LABEL } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import { readyToPrepare } from "@/lib/store-order";
import { listOrders } from "@/server/order-store";
import { rememberOrderPrepare } from "@/server/agent-order-prepare-cache";
import { buildOrderPrepareTemplate } from "@/server/agent-order-prepare-local";
import { parseOpenAIOrderPrepare } from "@/server/agent-order-prepare-parse";
import type { OrderPreparePack } from "@/server/agent-order-prepare-types";

/**
 * AG-06 · preparar paquete de envío / sync (borrador).
 * No cambia el estado del pedido ni envía al proveedor.
 */
export async function generateOrderPrepare(orderNumber: string): Promise<OrderPreparePack | null> {
  const needle = orderNumber.trim();
  if (!needle) return null;
  const order = (await listOrders()).find((item) => item.number === needle || item.number === decodeURIComponent(needle));
  if (!order) return null;

  const { listSizeGuides } = await import("@/server/catalog-store");
  const sizeGuides = await listSizeGuides();
  const template = buildOrderPrepareTemplate(order, sizeGuides);

  const { openAIKeyConfigured } = await import("@/server/openai-client");
  if (!openAIKeyConfigured()) {
    rememberOrderPrepare(template);
    return template;
  }

  try {
    const { chatJsonCompletion } = await import("@/server/openai-client");
    const system = [
      "Eres AG-06 Gestor de Pedidos de COMPRUKI (panel dueño, Colombia).",
      "Devuelve SOLO JSON: {checklist:string[], blockers:string[]}.",
      "checklist: 2 a 5 pasos internos para preparar el envío/sync a mano.",
      "blockers: 0 a 4 bloqueos reales según los datos; vacío si no hay.",
      "No inventes números de guía ni digas que enviaste al proveedor.",
      "Español colombiano. No menciones Dropi ni OpenAI por nombre.",
      "Generar el paquete no cambia el estado ni crea el pedido afuera.",
    ].join(" ");

    const completion = await chatJsonCompletion({
      system,
      user: JSON.stringify({
        number: order.number,
        status: order.status,
        statusLabel: STATUS_LABEL[order.status],
        totalLabel: formatCop(order.total),
        hasProviderRef: Boolean(order.providerRef?.trim()),
        city: order.city,
        department: order.department ?? null,
        lineCount: order.lines.length,
        localBlockers: template.blockers,
        readyToPrepare: readyToPrepare(order),
      }),
      maxTokens: 550,
    });

    if (!completion.ok) {
      rememberOrderPrepare(template);
      return template;
    }

    const parsed = parseOpenAIOrderPrepare(completion.text);
    if (!parsed) {
      rememberOrderPrepare(template);
      return template;
    }

    const pack: OrderPreparePack = {
      orderNumber: order.number,
      ready: (parsed.blockers.length === 0 ? template.blockers : parsed.blockers).length === 0,
      blockers: parsed.blockers.length > 0 ? parsed.blockers : template.blockers,
      checklist: parsed.checklist,
      handoffText: template.handoffText,
      via: "openai",
      costEstimateCop: completion.costEstimateCop,
    };
    rememberOrderPrepare(pack);
    return pack;
  } catch {
    rememberOrderPrepare(template);
    return template;
  }
}