import { randomUUID } from "node:crypto";
import { campaignSkusInOrder } from "@/lib/campaign";
import { bogotaNow } from "@/lib/catalog";
import {
  nextOrderNumber,
  normalizePhone,
  orderTotal,
  pendingCheckoutMatch,
  pendingPhoneIsFull,
  validateCheckout,
  validateDocument,
  type CheckoutInput,
  type StoreOrder,
} from "@/lib/store-order";
import { CHECKOUT_BURST_ERROR, CHECKOUT_CREATE_RULE, CHECKOUT_TRY_RULE } from "@/lib/public-limits";
import { listProducts } from "@/server/catalog-store";
import { allocateOrderId, newHistoryEventId, readOrders, writeOrders } from "@/server/order-store-io";
import { clientAddress, takePublicAttempt } from "@/server/public-guard";
import { buildCheckoutLines } from "@/server/order-store-customer-place-lines";
import { scheduleNewOrderPush } from "@/server/order-store-customer-place-notify";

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
  const built = buildCheckoutLines(input, catalog);
  if (built.error) return { error: built.error, order: null };
  const lines = built.lines;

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
  scheduleNewOrderPush(order);

  return { error: null, order, repeated: false };
}