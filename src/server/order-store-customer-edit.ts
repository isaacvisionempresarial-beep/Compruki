import { bogotaNow, sizeChoiceLabel, variantFits } from "@/lib/catalog";
import {
  applyOrderAction,
  canEditLines,
  validateBuyerNote,
  validateCustomerReason,
  validateDelivery,
  type DeliveryDraft,
  type OrderLine,
  type StoreOrder,
} from "@/lib/store-order";
import { listProducts } from "@/server/catalog-store";
import { keptTotalNote, newHistoryEventId, readOrders, writeOrders } from "@/server/order-store-io";

export async function cancelOrderByCustomer(id: string, token: string, rawReason: string) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current || !token || current.viewToken !== token) return { error: "No encontré ese pedido.", order: null };
  if (current.status !== "pendiente_confirmacion") {
    return { error: "Este pedido ya lo está atendiendo la tienda. Para cancelarlo, escríbele.", order: null };
  }

  const checked = validateCustomerReason(rawReason);
  if (checked.error || !checked.value) {
    return {
      error: rawReason.trim()
        ? "El motivo puede tener hasta 160 caracteres."
        : "Escribe por qué lo cancelas, hasta 160 caracteres.",
      order: null,
    };
  }

  const result = applyOrderAction(current, "cancelar");
  if (result.error || !result.order) return { error: result.error ?? "No se pudo cancelar el pedido.", order: null };

  const order: StoreOrder = {
    ...result.order,
    customerReason: checked.value,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName: current.customerName,
        summary: "Canceló su pedido antes de la confirmación. Deja de sumar en las ventas. El total guardado no cambió. Nadie cobra en la tienda.",
      },
      ...current.history,
    ],
  };
  delete order.customerNotifiedAt;
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}

export async function correctDeliveryByCustomer(id: string, token: string, input: DeliveryDraft) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current || !token || current.viewToken !== token) return { error: "No encontré ese pedido.", order: null };
  if (current.status !== "pendiente_confirmacion") {
    return { error: "La tienda ya está atendiendo este pedido. Para cambiar la entrega, escríbele.", order: null };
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
        actorName: current.customerName,
        summary: keptTotalNote("Corrigió sus datos de entrega."),
      },
      ...current.history,
    ],
  };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}

export async function chooseSizeByCustomer(
  id: string,
  token: string,
  drafts: Array<{ sku: string; variant: string; nextVariant: string }>,
) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current || !token || current.viewToken !== token) return { error: "No encontré ese pedido.", order: null, saved: false };
  if (!canEditLines(current)) {
    return {
      error: "La tienda ya está atendiendo este pedido. Para cambiar la talla o el tamaño, escríbele.",
      order: null,
      saved: false,
    };
  }
  if (drafts.length !== current.lines.length) return { error: "Un producto del pedido ya no coincide.", order: null, saved: false };

  const products = (await listProducts()).filter((product) => product.published);
  const used = new Set<number>();
  const lines: OrderLine[] = [];
  const changes: Array<{ line: OrderLine; hadChoice: boolean }> = [];

  for (const draft of drafts) {
    const variant = draft.variant.trim();
    const index = current.lines.findIndex(
      (line, position) => !used.has(position) && line.sku === draft.sku.trim() && (line.variant ?? "") === variant,
    );
    if (index < 0) return { error: "Un producto del pedido ya no coincide.", order: null, saved: false };
    used.add(index);
    const line = current.lines[index];
    const product = products.find((item) => item.sku === line.sku);
    const next = draft.nextVariant.trim();
    if (!product?.sizeKind || product.variants.length === 0) {
      if (next !== (line.variant ?? "")) return { error: "Ese producto no tiene tallas ni tamaños.", order: null, saved: false };
      lines.push(line);
      continue;
    }
    if (!variantFits(product.variants, next)) {
      return { error: product.sizeKind === "tamano" ? "Elige el tamaño." : "Elige la talla.", order: null, saved: false };
    }
    const updated: OrderLine = { ...line, variant: next, sizeKind: product.sizeKind };
    const hadChoice = variantFits(product.variants, line.variant ?? "");
    if (!hadChoice || (line.variant ?? "") !== next || line.sizeKind !== product.sizeKind) changes.push({ line: updated, hadChoice });
    lines.push(updated);
  }

  if (changes.length === 0) return { error: null, order: current, saved: false };

  const only = changes.length === 1 ? changes[0] : null;
  const lead = only
    ? `${only.hadChoice ? "Cambió" : "Eligió"} ${only.line.sizeKind === "tamano" ? "el tamaño" : "la talla"} de ${only.line.title}: quedó ${sizeChoiceLabel(only.line.sizeKind, only.line.variant ?? "")}.`
    : "Actualizó las tallas o tamaños del pedido.";
  const order: StoreOrder = {
    ...current,
    lines,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName: current.customerName,
        summary: `${lead} El total guardado no cambió. El precio de la línea tampoco. Nadie cobra en la tienda. El catálogo no cambió.`,
      },
      ...current.history,
    ],
  };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order, saved: true };
}

export async function saveBuyerNoteByCustomer(id: string, token: string, raw: string) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current || !token || current.viewToken !== token) return { error: "No encontré ese pedido.", order: null };
  if (current.status !== "pendiente_confirmacion") {
    return { error: "La tienda ya está atendiendo este pedido. Para avisarle, escríbele.", order: null };
  }

  const checked = validateBuyerNote(raw);
  if (checked.error || checked.value === null) return { error: checked.error ?? "No se pudo guardar el aviso.", order: null };
  const previous = current.buyerNote?.trim() ?? "";
  if (checked.value === previous) return { error: null, order: current };

  const order: StoreOrder = {
    ...current,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName: current.customerName,
        summary: keptTotalNote(
          checked.value
            ? previous
              ? "Actualizó el aviso para la tienda."
              : "Dejó un aviso para la tienda."
            : "Quitó el aviso para la tienda.",
        ),
      },
      ...current.history,
    ],
  };
  if (checked.value) order.buyerNote = checked.value;
  else delete order.buyerNote;
  delete order.buyerNoteSeenAt;
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}

