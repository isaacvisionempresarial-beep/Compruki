import { bogotaNow, sizeChoiceLabel, variantFits } from "@/lib/catalog";
import { formatCop } from "@/lib/format";
import {
  adoptCatalogCosts,
  adoptSkuCosts,
  skuCostScope,
  applyOrderAction,
  catalogCostSummary,
  canEditDelivery,
  needsClosedDepartment,
  validateDepartment,
  canEditLines,
  canNoteDropiNumber,
  collectionAmountSummary,
  confirmSizeError,
  lineName,
  normalizeProviderRef,
  needsCustomerReason,
  shippingClearedSummary,
  collectionMarkSummary,
  orderTotal,
  prepareDropiError,
  resolveIncidenceError,
  validateCustomerReason,
  validateDelivery,
  validateInternalNote,
  validateLineEdits,
  validateProviderRef,
  type DeliveryDraft,
  type LineEdit,
  type OrderAction,
  type OrderLine,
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

export async function applyCatalogCosts(id: string, actorName: string) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null, saved: false };

  const products = await listProducts();
  const adopted = adoptCatalogCosts(
    current,
    products.map((product) => ({
      sku: product.sku,
      cost: product.cost,
      shipping: product.shipping,
      commissions: product.commissions,
    })),
  );
  if (adopted.error) return { error: adopted.error, order: null, saved: false };
  if (adopted.mode === "igual") return { error: null, order: current, saved: false };

  const order: StoreOrder = {
    ...current,
    lines: adopted.lines,
    total: current.total,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary: catalogCostSummary(adopted.mode, current, adopted.lines),
      },
      ...current.history,
    ],
  };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order, saved: true };
}

export async function applySkuCatalogCosts(sku: string, actorName: string, scope: "cuentan" | "fuera") {
  const needle = sku.trim().toUpperCase();
  if (scope !== "cuentan" && scope !== "fuera") return { error: "Elige si copias los que ya cuentan o los que siguen fuera.", saved: 0 };
  if (!needle) return { error: "Falta el SKU.", saved: 0 };
  const product = (await listProducts()).find((item) => item.sku === needle);
  if (!product) return { error: "No encontré esa ficha.", saved: 0 };
  const guide = { sku: product.sku, cost: product.cost, shipping: product.shipping, commissions: product.commissions };
  const orders = await readOrders();
  const plans = orders.map((current) => ({ current, adopted: adoptSkuCosts(current, needle, guide) }));
  const blocked = plans.find((plan) => plan.adopted.error);
  if (blocked?.adopted.error) return { error: blocked.adopted.error, saved: 0 };
  let saved = 0;
  const next = plans.map(({ current, adopted }) => {
    if (adopted.mode !== "reemplazar" || skuCostScope(current.status) !== scope) return current;
    saved += 1;
    const summary =
      scope === "cuentan"
        ? "Desde la ficha, reemplazó el costo guardado con las cifras de hoy en un pedido que ya cuenta. El precio del pedido no cambió. El total guardado no cambió. No es dinero cobrado."
        : "Desde la ficha, reemplazó el costo guardado con las cifras de hoy. El pedido sigue fuera de la cuenta. El precio no cambió. El total guardado no cambió. No es dinero cobrado.";
    return {
      ...current,
      lines: adopted.lines,
      total: current.total,
      history: [
        {
          id: newHistoryEventId(),
          at: bogotaNow(),
          actorName,
          summary,
        },
        ...current.history,
      ],
    };
  });
  if (saved === 0) return { error: null, saved: 0 };
  await writeOrders(next);
  return { error: null, saved };
}

export async function saveFreight(
  id: string,
  input: { actualShipping: number | null; returnFreight: number | null; collectionCost: number | null },
  actorName: string,
) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };
  if (current.status !== "entregado" && current.status !== "devuelto") {
    return { error: "El flete se anota cuando el pedido está entregado o devuelto.", order: null };
  }
  if (invalidPesos(input.actualShipping) || invalidPesos(input.returnFreight)) {
    return { error: "Escribe el flete en pesos, sin centavos, hasta $5.000.000.", order: null };
  }
  if (invalidPesos(input.collectionCost)) {
    return { error: "Escribe el recaudo en pesos, sin centavos, hasta $5.000.000.", order: null };
  }

  const next: StoreOrder = { ...current };
  const notes: string[] = [];

  if (current.status === "entregado" && input.actualShipping !== (current.actualShipping ?? null)) {
    if (input.actualShipping === null) {
      delete next.actualShipping;
      notes.push(shippingClearedSummary(next));
    } else {
      next.actualShipping = input.actualShipping;
      notes.push(`Anotó el flete real del envío en ${formatCop(input.actualShipping)}.`);
    }
  }

  if (current.status === "entregado" && current.collected && input.collectionCost !== (current.collectionCost ?? null)) {
    if (input.collectionCost === null) {
      delete next.collectionCost;
      notes.push(collectionAmountSummary(next, null));
    } else {
      next.collectionCost = input.collectionCost;
      notes.push(collectionAmountSummary(next, input.collectionCost));
    }
  }

  if (current.status === "devuelto" && input.returnFreight !== (current.returnFreight ?? null)) {
    if (input.returnFreight === null) {
      delete next.returnFreight;
      notes.push("Quitó el flete de la devolución.");
    } else {
      next.returnFreight = input.returnFreight;
      notes.push(`Anotó el flete de la devolución en ${formatCop(input.returnFreight)}. Resta de la utilidad realizada.`);
    }
  }

  if (notes.length === 0) return { error: null, order: current };

  const order: StoreOrder = {
    ...next,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary: `${notes.join(" ")} El total guardado no cambió. No es dinero cobrado.`,
      },
      ...current.history,
    ],
  };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}

export async function saveProviderRef(id: string, raw: string | null, actorName: string) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };
  if (!canNoteDropiNumber(current)) {
    return { error: "Confirma el pedido antes de anotar un número de Dropi.", order: null };
  }

  if (raw === null) {
    if (!current.providerRef) return { error: null, order: current };
    const cleared: StoreOrder = { ...current };
    delete cleared.providerRef;
    const order: StoreOrder = {
      ...cleared,
      history: [
        {
          id: newHistoryEventId(),
          at: bogotaNow(),
          actorName,
          summary: keptTotalNote("Quitó el número de Dropi anotado a mano. La cola vuelve a quedar bloqueada, sin envío."),
        },
        ...current.history,
      ],
    };
    await writeOrders(orders.map((item) => (item.id === id ? order : item)));
    return { error: null, order };
  }

  const checked = validateProviderRef(raw);
  if (checked.error || !checked.value) return { error: checked.error ?? "Escribe el número que te dio Dropi.", order: null };
  if (normalizeProviderRef(current.providerRef ?? "") === checked.value) return { error: null, order: current };

  const order: StoreOrder = {
    ...current,
    providerRef: checked.value,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary: keptTotalNote(`Anotó el número de Dropi cargado a mano: ${checked.value}. Desde aquí no se envió el pedido y la cola no lo reintentará.`),
      },
      ...current.history,
    ],
  };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}

export async function saveClosedDepartment(id: string, raw: string, actorName: string) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };
  if (current.department?.trim()) return { error: "Este pedido ya tiene departamento.", order: null };
  if (!needsClosedDepartment(current)) {
    return { error: "Este pedido todavía se corrige en la entrega.", order: null };
  }

  const departmentError = validateDepartment(raw, true);
  if (departmentError) return { error: departmentError, order: null };
  const department = raw.trim().replace(/\s+/g, " ");
  const order: StoreOrder = {
    ...current,
    department,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary: keptTotalNote("Anotó el departamento. El texto para Dropi lo lleva. El estado no cambia y Dropi no está conectado: no se entera desde aquí."),
      },
      ...current.history,
    ],
  };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}

export async function saveDelivery(id: string, input: DeliveryDraft, actorName: string) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };
  if (!canEditDelivery(current)) {
    return {
      error: "Estos datos ya no se corrigen: el pedido salió, se entregó, se canceló o se devolvió.",
      order: null,
    };
  }

  const checked = validateDelivery(input);
  if (checked.error || !checked.value) return { error: checked.error ?? "Revisa los datos de entrega.", order: null };
  const next = checked.value;
  const same =
    current.customerName === next.customerName &&
    current.phone === next.phone &&
    current.city === next.city &&
    (current.department?.trim() ?? "") === next.department &&
    (current.document ?? "") === next.document &&
    current.address === next.address &&
    current.reference === next.reference;
  if (same) return { error: null, order: current };

  const order: StoreOrder = {
    ...current,
    ...next,
    department: next.department || undefined,
    document: next.document || undefined,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary: keptTotalNote("Actualizó los datos de entrega. Dropi no está conectado: no se entera desde aquí."),
      },
      ...current.history,
    ],
  };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}

export async function saveOrderLines(
  id: string,
  drafts: LineEdit[],
  actorName: string,
  options?: { restrictMoney?: boolean },
) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };

  const products = await listProducts();
  const checked = validateLineEdits(current, drafts, (sku) => {
    const product = products.find((item) => item.sku === sku);
    return product ? { variants: product.variants, sizeKind: product.sizeKind } : null;
  });
  if (checked.error || !checked.lines) return { error: checked.error ?? "Revisa las cantidades.", order: null };
  const lines = checked.lines;
  if (options?.restrictMoney && lineMoneyTouched(current.lines, drafts)) {
    return { error: "Solo el propietario puede cambiar la cantidad o quitar productos.", order: null };
  }
  const same =
    current.lines.length === lines.length &&
    current.lines.every(
      (line, index) =>
        line.sku === lines[index]?.sku &&
        (line.variant ?? "") === (lines[index]?.variant ?? "") &&
        (line.sizeKind ?? "") === (lines[index]?.sizeKind ?? "") &&
        line.quantity === lines[index]?.quantity,
    );
  if (same) return { error: null, order: current };

  const total = orderTotal(lines);
  const removed = current.lines.length - lines.length;
  const changedQuantity = drafts.some((draft) => {
    const previous = current.lines.find((item) => item.sku === draft.sku.trim() && (item.variant ?? "") === draft.variant.trim());
    return previous !== undefined && previous.quantity !== draft.quantity;
  });
  const sizeChanges = drafts.flatMap((draft) => {
    const next = (draft.nextVariant ?? draft.variant).trim();
    if (next === draft.variant.trim()) return [];
    const line = lines.find((item) => item.sku === draft.sku.trim() && (item.variant ?? "") === next);
    return line ? [line] : [];
  });
  const lead =
    removed > 0 && (changedQuantity || sizeChanges.length > 0)
      ? "Actualizó los productos del pedido."
      : removed > 0
        ? removed === 1
          ? "Quitó un producto del pedido."
          : "Quitó productos del pedido."
        : changedQuantity
          ? sizeChanges.length > 0
            ? "Actualizó los productos del pedido."
            : "Actualizó las cantidades del pedido."
          : sizeChanges.length === 1
            ? `Cambió ${sizeChanges[0].sizeKind === "tamano" ? "el tamaño" : "la talla"} de ${sizeChanges[0].title}: quedó ${sizeChoiceLabel(sizeChanges[0].sizeKind, sizeChanges[0].variant ?? "")}.`
            : "Actualizó las tallas o tamaños del pedido.";
  const order: StoreOrder = {
    ...current,
    lines,
    total,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary: `${lead} ${total === current.total ? "El total guardado no cambió." : `El total guardado quedó en ${formatCop(total)}.`} No es dinero cobrado. El precio guardado de cada línea que sigue no cambió. El catálogo no cambió. Dropi no está conectado: no se entera desde aquí.`,
      },
      ...current.history,
    ],
  };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}

function lineMoneyTouched(lines: StoreOrder["lines"], drafts: LineEdit[]) {
  if (drafts.length !== lines.length) return true;
  return drafts.some((draft) => {
    const previous = lines.find((item) => item.sku === draft.sku.trim() && (item.variant ?? "") === draft.variant.trim());
    return previous !== undefined && previous.quantity !== draft.quantity;
  });
}

export async function addOrderLine(
  id: string,
  input: { sku: string; variant: string; quantity: number },
  actorName: string,
) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };
  if (!canEditLines(current)) {
    return { error: "Solo puedes agregar un producto mientras el pedido está pendiente de confirmación.", order: null };
  }
  if (current.lines.length >= 20) return { error: "El pedido ya tiene el máximo de productos.", order: null };
  if (!Number.isInteger(input.quantity) || input.quantity < 1 || input.quantity > 5) {
    return { error: "Cada producto puede pedirse de 1 a 5 unidades.", order: null };
  }

  const sku = input.sku.trim().toUpperCase();
  if (!sku) return { error: "Elige un producto.", order: null };
  const product = (await listProducts()).find((item) => item.sku === sku);
  const variant = input.variant.trim();
  if (!product || !product.published || !product.available) {
    return { error: "Ese producto no se puede agregar. Tiene que estar publicado y disponible.", order: null };
  }
  if (!variantFits(product.variants, variant)) {
    return { error: product.sizeKind === "tamano" ? "Elige el tamaño." : "Elige la talla.", order: null };
  }
  if (current.lines.some((line) => line.sku === product.sku && (line.variant ?? "") === variant)) {
    return { error: "Ese producto ya está en el pedido. Cambia la cantidad.", order: null };
  }

  const line = {
    sku: product.sku,
    title: product.title,
    unitPrice: product.price,
    unitCost: product.cost,
    unitShipping: product.shipping,
    unitCommissions: product.commissions,
    quantity: input.quantity,
    ...(variant ? { variant, ...(product.sizeKind ? { sizeKind: product.sizeKind } : {}) } : {}),
  };
  const lines = [...current.lines, line];
  const total = orderTotal(lines);
  const order: StoreOrder = {
    ...current,
    lines,
    total,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary: `Agregó ${lineName(line)}. Copió el precio de la ficha de hoy. El catálogo no cambió. El total guardado quedó en ${formatCop(total)}. No es dinero cobrado. Dropi no está conectado: no se entera desde aquí.`,
      },
      ...current.history,
    ],
  };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}

export async function saveInternalNote(id: string, raw: string, actorName: string) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };

  const checked = validateInternalNote(raw);
  if (checked.error) return { error: checked.error, order: null };
  const nextNote = checked.value;
  const previous = current.internalNote ?? "";
  if ((nextNote ?? "") === previous) return { error: null, order: current };

  const stored: StoreOrder = { ...current };
  if (nextNote) stored.internalNote = nextNote;
  else delete stored.internalNote;

  const order: StoreOrder = {
    ...stored,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary: keptTotalNote(nextNote ? (previous ? "Actualizó la nota interna." : "Anotó una nota interna.") : "Quitó la nota interna."),
      },
      ...current.history,
    ],
  };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}

export async function markCustomerNotice(id: string, intent: "avisar" | "quitar", actorName: string) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };

  if (intent === "quitar") {
    if (!current.customerNotifiedAt) return { error: null, order: current };
    const cleared: StoreOrder = { ...current };
    delete cleared.customerNotifiedAt;
    const order: StoreOrder = {
      ...cleared,
      history: [
        {
          id: newHistoryEventId(),
          at: bogotaNow(),
          actorName,
          summary: keptTotalNote("Quitó la marca de aviso al cliente."),
        },
        ...current.history,
      ],
    };
    await writeOrders(orders.map((item) => (item.id === id ? order : item)));
    return { error: null, order };
  }

  if (current.customerNotifiedAt) return { error: null, order: current };
  const order: StoreOrder = {
    ...current,
    customerNotifiedAt: bogotaNow(),
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary: keptTotalNote("Marcó que avisó al cliente. Desde aquí no se envió el mensaje."),
      },
      ...current.history,
    ],
  };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}

export async function markBuyerNoteSeen(id: string, intent: "leer" | "quitar", actorName: string) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };
  if (!current.buyerNote?.trim()) {
    return { error: "Este pedido no tiene aviso del comprador.", order: null };
  }

  if (intent === "quitar") {
    if (!current.buyerNoteSeenAt) return { error: null, order: current };
    const cleared: StoreOrder = { ...current };
    delete cleared.buyerNoteSeenAt;
    const order: StoreOrder = {
      ...cleared,
      history: [
        {
          id: newHistoryEventId(),
          at: bogotaNow(),
          actorName,
          summary: keptTotalNote("Quitó la marca de lectura del aviso del comprador."),
        },
        ...current.history,
      ],
    };
    await writeOrders(orders.map((item) => (item.id === id ? order : item)));
    return { error: null, order };
  }

  if (current.buyerNoteSeenAt) return { error: null, order: current };
  const order: StoreOrder = {
    ...current,
    buyerNoteSeenAt: bogotaNow(),
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary: keptTotalNote("Marcó que leyó el aviso del comprador. El aviso sigue en el pedido."),
      },
      ...current.history,
    ],
  };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}

function invalidPesos(value: number | null) {
  return value !== null && (!Number.isInteger(value) || value < 0 || value > 5_000_000);
}
