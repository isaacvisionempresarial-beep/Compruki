import { bogotaNow } from "@/lib/catalog";
import {
  applyOrderAction,
  collectionMarkSummary,
  confirmSizeError,
  needsCustomerReason,
  prepareDropiError,
  resolveIncidenceError,
  validateCustomerReason,
  type OrderAction,
  type StoreOrder,
} from "@/lib/store-order";
import { listProducts } from "@/server/catalog-store";
import { keptTotalNote, newHistoryEventId, readOrders, writeOrders } from "@/server/order-store-io";

export async function updateOrder(id: string, action: OrderAction, actorName: string, rawReason = "") {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };

  if (action === "preparar") {
    const dropiError = prepareDropiError(current);
    if (dropiError) return { error: dropiError, order: null };
  }

  if (action === "resolver") {
    const reasonError = resolveIncidenceError(current);
    if (reasonError) return { error: reasonError, order: null };
  }

  const result = applyOrderAction(current, action);
  if (result.error || !result.order) return { error: result.error ?? "No se pudo actualizar el pedido.", order: null };

  if (action === "confirmar") {
    const sizeError = confirmSizeError(
      current,
      (await listProducts()).map((product) => ({
        sku: product.sku,
        variants: product.variants,
        sizeKind: product.sizeKind ?? null,
      })),
    );
    if (sizeError) return { error: sizeError, order: null };
  }

  let customerReason: string | undefined;
  if (needsCustomerReason(action)) {
    const checked = validateCustomerReason(rawReason);
    if (checked.error || !checked.value) return { error: checked.error ?? "Escribe el motivo para el cliente.", order: null };
    customerReason = checked.value;
  }

  const order: StoreOrder = {
    ...result.order,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary:
          action === "cobrar" || action === "quitar_cobro"
            ? collectionMarkSummary(current, action === "cobrar")
            : saleStopSummary(action, result.summary, current.collected),
      },
      ...current.history,
    ],
  };
  if (customerReason) order.customerReason = customerReason;
  else if (action !== "resolver") delete order.customerReason;
  if (order.status !== current.status || order.collected !== current.collected) delete order.customerNotifiedAt;

  await writeOrders(orders.map((item) => (item.id === id ? order : item)));

  if (order.status !== current.status) {
    void import("@/server/customer-mail")
      .then(({ notifyCustomerOrderStatus }) => notifyCustomerOrderStatus(order, current.status))
      .catch(() => undefined);
  }

  if (action === "incidencia" && order.status === "incidencia") {
    void import("@/server/tenant")
      .then(async ({ getPilotTenantId }) => {
        const { notifyOrderIncidenciaPush } = await import("@/server/push/send");
        const tenantId = await getPilotTenantId();
        await notifyOrderIncidenciaPush({
          tenantId,
          orderNumber: order.number,
          customerName: order.customerName,
          orderId: order.id,
        });
      })
      .catch(() => undefined);
  }

  return { error: null, order };
}

function saleStopSummary(action: OrderAction, summary: string, wasCollected: boolean) {
  if (action !== "incidencia" && action !== "cancelar" && action !== "devolver") return summary;
  const note = `${summary} El total guardado no cambió. Nadie cobra en el sitio.`;
  if (action === "devolver" && wasCollected) return `${note} Se quitó la marca de cobro.`;
  return note;
}

export async function saveIncidenceReason(id: string, rawReason: string, actorName: string) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null, saved: false };
  if (current.status !== "incidencia") {
    return { error: "Este pedido no está en incidencia.", order: null, saved: false };
  }

  const checked = validateCustomerReason(rawReason);
  if (checked.error || !checked.value) {
    return { error: checked.error ?? "Escribe el motivo para el cliente.", order: null, saved: false };
  }
  if ((current.customerReason ?? "") === checked.value) return { error: null, order: current, saved: false };

  const order: StoreOrder = {
    ...current,
    customerReason: checked.value,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary: keptTotalNote("Anotó el motivo de la incidencia. El cliente lo ve en el pedido. Dropi no está conectado: no se entera desde aquí."),
      },
      ...current.history,
    ],
  };
  delete order.customerNotifiedAt;
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order, saved: true };
}

export async function saveReturnReason(id: string, rawReason: string, actorName: string) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null, saved: false };
  if (current.status !== "devuelto") {
    return { error: "Este pedido no está devuelto.", order: null, saved: false };
  }

  const checked = validateCustomerReason(rawReason);
  if (checked.error || !checked.value) {
    return { error: checked.error ?? "Escribe el motivo para el cliente.", order: null, saved: false };
  }
  if ((current.customerReason ?? "") === checked.value) return { error: null, order: current, saved: false };

  const order: StoreOrder = {
    ...current,
    customerReason: checked.value,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary: keptTotalNote("Anotó el motivo de la devolución. El cliente lo ve en el pedido. Dropi no está conectado: no se entera desde aquí."),
      },
      ...current.history,
    ],
  };
  delete order.customerNotifiedAt;
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order, saved: true };
}
