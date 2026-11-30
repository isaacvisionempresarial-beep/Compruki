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


