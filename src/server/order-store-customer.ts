import { randomUUID } from "node:crypto";
import { campaignSkusInOrder } from "@/lib/campaign";
import { bogotaNow, sizeChoiceLabel, variantFits } from "@/lib/catalog";
import {
  applyOrderAction,
  canEditDelivery,
  canEditLines,
  confirmSizeError,
  lineName,
  nextOrderNumber,
  normalizePhone,
  orderTotal,
  pendingCheckoutMatch,
  pendingPhoneIsFull,
  validateBuyerNote,
  validateCheckout,
  validateCustomerReason,
  validateDelivery,
  validateDocument,
  type CheckoutInput,
  type DeliveryDraft,
  type OrderLine,
  type StoreOrder,
} from "@/lib/store-order";
import { CHECKOUT_BURST_ERROR, CHECKOUT_CREATE_RULE, CHECKOUT_TRY_RULE } from "@/lib/public-limits";
import { listProducts } from "@/server/catalog-store";
import { allocateOrderId, keptTotalNote, newHistoryEventId, readOrders, writeOrders } from "@/server/order-store-io";
import { clientAddress, takePublicAttempt } from "@/server/public-guard";

export async function placeOrder(
  input: CheckoutInput,
  customer?: { userId: string; email: string } | null,
) {
  if (!customer?.userId) {
    return {
      error: "Entra con tu cuenta para dejar el pedido. No se creó. Nadie cobra en la tienda.",
      order: null,
    };
  }

  const orders = await readOrders();
  const existing = orders.find((order) => order.idempotencyKey === input.idempotencyKey);
  if (existing) return { error: null, order: existing, repeated: false };

  const address = await clientAddress();
  if (!(await takePublicAttempt("checkout-try", address, CHECKOUT_TRY_RULE))) {
    return { error: CHECKOUT_BURST_ERROR, order: null };
  }

  const error = validateCheckout(input);
  if (error) return { error, order: null };

  const now = bogotaNow();
  const repeated = orders.find((order) => pendingCheckoutMatch(order, input, now));
  if (repeated) return { error: null, order: repeated, repeated: true };
  if (pendingPhoneIsFull(orders, input.phone)) {
    return {
      error: "Este celular ya tiene 3 pedidos pendientes. No se creó otro. Cuando la tienda confirme uno, se puede dejar uno distinto. El total guardado no cambió. Nadie cobra en la tienda.",
      order: null,
    };
  }
  const number = nextOrderNumber(orders.map((order) => order.number));
  if (!number) {
    return { error: "No hay un número libre para el pedido. No se creó. Nadie cobra en la tienda.", order: null };
  }

  const catalog = await listProducts();
  const lines = [];
  for (const line of input.lines) {
    const product = catalog.find((item) => item.sku === line.sku.toUpperCase());
    const variant = (line.variant ?? "").trim();
    if (!product || !product.published || !product.available || !variantFits(product.variants, variant)) {
      return {
        error: "Un producto del carrito ya no se puede pedir. Vuelve a la tienda y revísalo.",
        order: null,
      };
    }
    lines.push({
      sku: product.sku,
      title: product.title,
      unitPrice: product.price,
      unitCost: product.cost,
      unitShipping: product.shipping,
      unitCommissions: product.commissions,
      quantity: line.quantity,
      ...(variant ? { variant, ...(product.sizeKind ? { sizeKind: product.sizeKind } : {}) } : {}),
    });
  }

  const createdAt = bogotaNow();
  const customerName = input.customerName.trim();
  const campaignSkus = campaignSkusInOrder(lines, input.campaignSkus ?? []);
  const document = validateDocument(input.document).value;
  const order: StoreOrder = {
    id: allocateOrderId(orders.map((item) => item.id)),
    number,
    idempotencyKey: input.idempotencyKey,
    viewToken: randomUUID(),
    status: "pendiente_confirmacion",
    collected: false,
    createdAt,
    customerName,
    phone: normalizePhone(input.phone),
    ...(document ? { document } : {}),
    city: input.city.trim(),
    department: input.department.trim().replace(/\s+/g, " "),
    address: input.address.trim(),
    reference: input.reference.trim(),
    lines,
    total: orderTotal(lines),
    payment: "contra_entrega",
    customerUserId: customer.userId,
    ...(customer.email ? { customerEmail: customer.email } : {}),
    ...(campaignSkus.length > 0 ? { campaignEntry: true } : {}),
    history: [
      {
        id: newHistoryEventId(),
        at: createdAt,
        actorName: customerName,
        summary:
          campaignSkus.length > 0
            ? "Dejó el pedido con su cuenta, pendiente de confirmación. Entró por el enlace de campaña. No es gasto publicitario. El total guardado es el precio publicado de ese momento. Nadie cobró aquí."
            : "Dejó el pedido con su cuenta, pendiente de confirmación. El total guardado es el precio publicado de ese momento. Nadie cobró aquí.",
      },
    ],
  };

  if (!(await takePublicAttempt("checkout-create", address, CHECKOUT_CREATE_RULE))) {
    return { error: CHECKOUT_BURST_ERROR, order: null };
  }

  await writeOrders([order, ...orders]);

  void import("@/server/tenant")
    .then(async ({ getPilotTenantId }) => {
      const { notifyNewOrderPush } = await import("@/server/push/send");
      const { formatCop } = await import("@/lib/format");
      const tenantId = await getPilotTenantId();
      await notifyNewOrderPush({
        tenantId,
        orderNumber: order.number,
        customerName: order.customerName,
        totalLabel: formatCop(order.total),
        orderId: order.id,
      });
    })
    .catch(() => undefined);

  return { error: null, order, repeated: false };
}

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
