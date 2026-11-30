import { variantFits, type SizeKind } from "@/lib/catalog";
import { STATUS_LABEL, type OrderStatus, type Period } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import { normalizeProviderRef } from "@/lib/order-dropi-gates";

export type OrderLine = {
  sku: string;
  title: string;
  unitPrice: number;
  quantity: number;
  variant?: string;
  sizeKind?: SizeKind;
  unitCost?: number;
  unitShipping?: number;
  unitCommissions?: number;
};

export type OrderEvent = {
  id: string;
  at: string;
  actorName: string;
  summary: string;
};

export type StoreOrder = {
  id: string;
  number: string;
  idempotencyKey: string;
  viewToken: string;
  status: OrderStatus;
  collected: boolean;
  createdAt: string;
  customerName: string;
  phone: string;
  document?: string;
  city: string;
  department?: string;
  address: string;
  reference: string;
  lines: OrderLine[];
  total: number;
  payment: "contra_entrega";
  campaignEntry?: boolean;
  providerRef?: string;
  internalNote?: string;
  customerReason?: string;
  buyerNote?: string;
  /** Cuándo el panel marcó que leyó el aviso del comprador. Se limpia si el cliente actualiza el aviso. */
  buyerNoteSeenAt?: string;
  customerNotifiedAt?: string;
  /** Cuenta de comprador (Supabase Auth) que creó el pedido. */
  customerUserId?: string;
  customerEmail?: string;
  actualShipping?: number;
  returnFreight?: number;
  collectionCost?: number;
  history: OrderEvent[];
};

export type { CustomerOrder, CustomerStep } from "@/lib/order-customer";
export {
  customerMessage,
  customerPayLine,
  customerProgressNote,
  customerSizeHoldNote,
  customerStatusNote,
  customerSteps,
  orderWhatsAppText,
  payableTotalLabel,
  toCustomerOrder,
  validateBuyerNote,
  validateCustomerReason,
  whatsAppHref,
} from "@/lib/order-customer";

export type { OrderAction } from "@/lib/order-actions";
export {
  applyOrderAction,
  needsCustomerReason,
  ownerOnlyOrderIntent,
} from "@/lib/order-actions";
export {
  canEditDelivery,
  canEditLines,
  missingDepartmentNote,
  needsClosedDepartment,
  needsDepartment,
} from "@/lib/order-edit-gates";
export type { SizeGuide } from "@/lib/order-size";
export {
  confirmQueueNote,
  confirmSizeError,
  lineName,
  missingSizeNote,
  missingSizeQueueNote,
  needsSize,
  pendingSizeHoldPhrase,
  pendingSizeHolds,
  readyToConfirm,
} from "@/lib/order-size";
export type { CheckoutInput, DeliveryDraft } from "@/lib/order-checkout";
export {
  isStoreOrderId,
  nextOrderNumber,
  normalizeOrderNumber,
  normalizePhone,
  PENDING_PHONE_LIMIT,
  pendingCheckoutMatch,
  pendingPhoneIsFull,
  validateCheckout,
  validateDelivery,
  validateDepartment,
  validateDocument,
} from "@/lib/order-checkout";
export type { CostGuide, SkuCostScope } from "@/lib/order-costs";
export {
  accountHoldNote,
  adoptCatalogCosts,
  adoptSkuCosts,
  appliedCollectionCost,
  catalogCostLines,
  catalogCostMix,
  catalogCostQueueNote,
  catalogCostSummary,
  collectedWithoutCost,
  collectionAmountSummary,
  collectionMarkSummary,
  costQueueWarning,
  costShiftPhrase,
  lineMargin,
  needsCatalogCost,
  orderCostCopyNote,
  orderMargin,
  orderRealizedMargin,
  previewMarginsWithCatalogCosts,
  previewMarginsWithFreight,
  readyCostGuide,
  recordedReturnFreight,
  shippingClearedSummary,
  skuCostScope,
  storedUtilityCaveat,
} from "@/lib/order-costs";
export type { PriceGuide, StoredSkuLine } from "@/lib/order-drift";
export {
  costDrift,
  costDriftNote,
  fichaDrift,
  fichaDriftNote,
  orderPriceStayNote,
  priceDrift,
  priceDriftNote,
  resultDriftNote,
  storedSkuLines,
} from "@/lib/order-drift";
export {
  buyerNoteQueueNote,
  cancelledByCustomer,
  customerMissingReasonNote,
  needsBuyerNoteReview,
  needsCustomerNotice,
  needsIncidenceReason,
  needsReturnFreight,
  needsReturnReason,
} from "@/lib/order-flags";
export type { AttentionRow } from "@/lib/order-attention";
export {
  attentionCostAside,
  attentionQueueIsOwnerMoney,
  attentionQueues,
} from "@/lib/order-attention";
export type { CloseBasis, OrderSpan, ProductResult, ProductSource, SizeCount } from "@/lib/order-close";
export {
  closePhrase,
  closeSpanPhrase,
  ordersInSpan,
  orderTouchedInSpan,
  periodPhrase,
  resultsByProduct,
  spanPhrase,
  storeOrdersInPeriod,
  summarizeStoreOrders,
  widerPeriodWithResults,
} from "@/lib/order-close";
export {
  catalogDriftText,
  outsideCostCopyNote,
  periodCostShiftNote,
  skuCostGroupNote,
  skuCostGroups,
  skuCostPreviewNote,
} from "@/lib/order-sku-cost";
import { listOrderActions, type OrderAction } from "@/lib/order-actions";
import {
  attentionCostAside,
  attentionQueues,
} from "@/lib/order-attention";
import {
  closeSpanPhrase,
  listedNumbers,
  orderCountPhrase,
  resultsByProduct,
  summarizeStoreOrders,
  type CloseBasis,
  type OrderSpan,
} from "@/lib/order-close";
import {
  accountHoldNote,
  type CostGuide,
} from "@/lib/order-costs";
import {
  costDrift,
  costDriftNote,
  orderPriceStayNote,
  priceDrift,
  resultDriftNote,
  storedSkuLines,
  type PriceGuide,
} from "@/lib/order-drift";
import { canEditDelivery, canEditLines } from "@/lib/order-edit-gates";
import { customerMessage } from "@/lib/order-customer";
import {
  outsideCostCopyNote,
  periodCostShiftNote,
  skuCostPreviewNote,
} from "@/lib/order-sku-cost";
import {
  confirmSizeError,
  lineName,
  type SizeGuide,
} from "@/lib/order-size";

export function samePhoneMatches<T extends { id: string; phone: string; number: string }>(order: Pick<StoreOrder, "id" | "phone">, orders: T[]) {
  return orders
    .filter((item) => item.id !== order.id && item.phone === order.phone)
    .sort((a, b) => b.number.localeCompare(a.number, "es"));
}

export {
  attentionQueueOpensSync,
  attentionQueueOrderHref,
  ORDER_DETAIL_SECTION_IDS,
  orderDetailSectionHref,
  orderFocusHref,
  orderFocusId,
  SYNC_SECTION_IDS,
  syncFocusHref,
  syncSectionHref,
  type OrderDetailSectionId,
  type SyncSectionId,
} from "@/lib/order-nav";

export function dropiHandoffText(
  order: Pick<StoreOrder, "number" | "customerName" | "phone" | "document" | "department" | "city" | "address" | "reference" | "lines" | "total" | "providerRef">,
) {
  const products = order.lines.map(
    (line) => `${line.quantity} x ${lineName(line)} (${line.sku}) ${formatCop(line.unitPrice * line.quantity)}`,
  );
  return [
    `Pedido ${order.number}`,
    `Quien recibe: ${order.customerName}`,
    `Celular: ${order.phone}`,
    order.document ? `Cédula: ${order.document}` : "",
    order.department?.trim() ? `Departamento: ${order.department.trim()}` : "",
    `Ciudad: ${order.city}`,
    `Dirección: ${order.address}`,
    order.reference.trim() ? `Referencia: ${order.reference.trim()}` : "",
    "Pago: contra entrega. Nadie cobra al copiar este texto.",
    "Productos:",
    ...products,
    `Total guardado: ${formatCop(order.total)}`,
    "El envío no está incluido y se confirma aparte.",
    order.providerRef ? `Número ya anotado en Dropi: ${order.providerRef}` : "",
    "Este texto no crea el pedido en Dropi ni cambia el total guardado.",
  ]
    .filter(Boolean)
    .join("\n");
}

/** Vista previa de entrega para el comprador. Sin nombres de plataformas de envío. */
export function customerDeliveryPreviewText(
  order: Pick<StoreOrder, "number" | "customerName" | "phone" | "document" | "department" | "city" | "address" | "reference" | "lines" | "total" | "providerRef">,
) {
  const products = order.lines.map(
    (line) => `${line.quantity} x ${lineName(line)} (${line.sku}) ${formatCop(line.unitPrice * line.quantity)}`,
  );
  return [
    `Pedido ${order.number}`,
    `Quien recibe: ${order.customerName}`,
    `Celular: ${order.phone}`,
    order.document ? `Cédula: ${order.document}` : "",
    order.department?.trim() ? `Departamento: ${order.department.trim()}` : "",
    `Ciudad: ${order.city}`,
    `Dirección: ${order.address}`,
    order.reference.trim() ? `Referencia: ${order.reference.trim()}` : "",
    "Pago: contra entrega. Nadie cobra al ver este texto.",
    "Productos:",
    ...products,
    `Total guardado: ${formatCop(order.total)}`,
    "El envío no está incluido y se acuerda aparte. Sin guía ni fecha prometida.",
    order.providerRef ? `Número de seguimiento anotado: ${order.providerRef}` : "",
    "Esto no cobra ni cambia el total guardado.",
  ]
    .filter(Boolean)
    .join("\n");
}

export function orderTotal(lines: Array<Pick<OrderLine, "unitPrice" | "quantity">>) {
  return lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
}

const DISPATCH_SHEET: OrderStatus[] = ["confirmado", "en_preparacion", "en_transporte"];

export function dispatchSheetOrders(orders: StoreOrder[]) {
  return orders
    .filter((order) => DISPATCH_SHEET.includes(order.status))
    .sort((left, right) => right.number.localeCompare(left.number, "es"));
}

export function dispatchSheetText(orders: StoreOrder[]) {
  const rows = dispatchSheetOrders(orders);
  if (rows.length === 0) return "";
  return rows.map((order) => dropiHandoffText(order)).join("\n\n---\n\n");
}

export function closeSheetText(
  orders: StoreOrder[],
  span: OrderSpan,
  basis: CloseBasis = "creados",
  guides: SizeGuide[] = [],
  priceGuides: PriceGuide[] = [],
  costGuides: CostGuide[] = [],
  rest: StoreOrder[] = [],
) {
  const summary = summarizeStoreOrders(orders);
  const products = resultsByProduct(orders, guides);
  const lines = [
    `Cierre · ${closeSpanPhrase(span, basis)}`,
    "Copiar este texto no cobra ni cambia pedidos. Dropi no está conectado: desde aquí no se crea el pedido.",
  ];
  if (span !== "todo" && basis === "movidos") lines.push("El total guardado es el del pedido, no lo cobrado en ese día.");
  const holdSeen = new Set<string>();
  const driftLine = (order: StoreOrder, note: string) => {
    const hold = accountHoldNote(order.status);
    const extra = hold && !holdSeen.has(order.number) ? ` ${hold}` : "";
    if (extra) holdSeen.add(order.number);
    return `${order.number}. ${note}${extra}`;
  };
  const drifted = orders.flatMap((order) => {
    const note = orderPriceStayNote(order, priceGuides);
    return note ? [driftLine(order, note)] : [];
  });
  if (drifted.length > 0) {
    lines.push(
      "En estos pedidos la ficha de hoy no es el precio guardado. No hay botón para reescribir ese precio. El cierre sigue con el total guardado. Cambiar la ficha no lo reescribe. No es dinero cobrado.",
      ...drifted,
    );
  }
  const costDrifted = orders.flatMap((order) => {
    const note = costDriftNote(costDrift(order, costGuides));
    return note ? [driftLine(order, note)] : [];
  });
  if (costDrifted.length > 0) {
    lines.push(
      "En estos pedidos la ficha de hoy no es el costo guardado. El cierre sigue con el costo guardado y el total guardado. Cambiar la ficha no los reescribe. No es dinero cobrado.",
      ...costDrifted,
    );
  }
  lines.push(
    "",
    `Registrados: ${formatCop(summary.registered.amount)} · ${orderCountPhrase(summary.registered.count)}.${listedNumbers(summary.registered.numbers)} Total guardado. Sin cancelados ni devueltos. No es dinero cobrado.`,
    `Confirmados: ${formatCop(summary.confirmed.amount)} · ${orderCountPhrase(summary.confirmed.count)}.${listedNumbers(summary.confirmed.numbers)} Total guardado. Ya confirmados. No es dinero cobrado.`,
    `Entregados: ${formatCop(summary.delivered.amount)} · ${orderCountPhrase(summary.delivered.count)}.${listedNumbers(summary.delivered.numbers)} Total guardado. Estado entregado. No es dinero cobrado.`,
    `Cobrados: ${formatCop(summary.collected.amount)} · ${orderCountPhrase(summary.collected.count)}.${listedNumbers(summary.collected.numbers)} Total guardado de los marcados como cobrados. No es un cobro de este sitio ni la utilidad.`,
    "",
    `Margen estimado: ${formatCop(summary.estimatedMargin.amount)}.${listedNumbers(summary.estimatedMargin.numbers)} Margen de confirmados. No es dinero cobrado ni el total guardado.`,
  );
  if (summary.estimatedMargin.missingNumbers.length > 0) {
    lines.push(`Sin costo, no entra al margen estimado:${listedNumbers(summary.estimatedMargin.missingNumbers)}`);
  }
  lines.push(
    `Utilidad realizada: ${formatCop(summary.realized.amount)}.${listedNumbers(summary.realized.numbers)} Utilidad de pedidos entregados y marcados como cobrados. No es un cobro de este sitio ni el total guardado.`,
  );
  if (summary.realized.missingNumbers.length > 0) {
    lines.push(`Cobrado sin costo, no entra a la utilidad:${listedNumbers(summary.realized.missingNumbers)}`);
  }
  const periodShift = periodCostShiftNote(orders, costGuides, span === "todo" ? "" : "este período", span === "todo" ? [] : rest);
  if (periodShift) lines.push(periodShift);
  if (summary.returnFreight > 0) {
    lines.push(`Flete de devolución: ${formatCop(summary.returnFreight)}.${listedNumbers(summary.returnFreightNumbers)} Resta de la utilidad.`);
  }
  if (summary.collectionCost > 0) {
    lines.push(`Recaudo real: ${formatCop(summary.collectionCost)}.${listedNumbers(summary.collectionCostNumbers)} No es el total guardado.`);
  }
  lines.push(
    `Devueltos: ${formatCop(summary.returned.amount)} · ${orderCountPhrase(summary.returned.count)}.${listedNumbers(summary.returned.numbers)} Total guardado. No entra a la utilidad.`,
    "",
    "Por producto",
  );
  if (products.length === 0) {
    lines.push(span === "todo" ? "No hay pedidos confirmados ni devueltos." : "En este período no hay pedidos confirmados ni devueltos.");
  } else {
    if (products.some((row) => resultDriftNote(orders, row.sku, priceGuides, costGuides))) {
      lines.push("Si la ficha de hoy no es el precio o el costo guardado, va bajo ese producto. El margen y la utilidad siguen con lo guardado.");
    }
    for (const row of products) {
      const sources = row.sources.map((source) => `${source.number} ${STATUS_LABEL[source.status]}`).join(", ");
      const estimated =
        row.confirmedUnits > 0
          ? `${formatCop(row.estimatedMargin)} · ${row.confirmedUnits === 1 ? "1 unidad confirmada" : `${row.confirmedUnits} unidades confirmadas`} · total guardado ${formatCop(row.confirmedAmount)}`
          : "sin unidades confirmadas";
      const realized =
        row.realizedUnits > 0 && row.realizedMissingUnits === row.realizedUnits
          ? "sin costo, no entra"
          : row.realizedUnits > 0
            ? `${formatCop(row.realizedMargin)} · ${row.realizedUnits === 1 ? "1 unidad entregada y cobrada" : `${row.realizedUnits} unidades entregadas y cobradas`}`
            : "todavía no entra";
      const returned =
        row.returnFreight > 0
          ? `${formatCop(row.returnedAmount)} · total guardado · flete de devolución ${formatCop(row.returnFreight)} resta de la utilidad`
          : `${formatCop(row.returnedAmount)} · total guardado · no entra a la utilidad`;
      const drift = resultDriftNote(orders, row.sku, priceGuides, costGuides);
      const guide = costGuides.find((item) => item.sku === row.sku);
      const preview = guide ? skuCostPreviewNote(orders, row.sku, guide, span === "todo" ? "" : "este período", span === "todo" ? [] : rest) : "";
      lines.push(
        `${row.title} (${row.sku})`,
        sources ? `Pedidos: ${sources}.` : "Sin pedidos en la cuenta.",
        `Margen estimado: ${estimated}. No es dinero cobrado.`,
        `Utilidad realizada: ${realized}. No es el total guardado.`,
        `Devuelto: ${returned}.`,
        ...(drift ? [drift] : []),
        ...(preview ? [preview] : []),
        ...(guide ? [outsideCostCopyNote(storedSkuLines([...orders, ...rest], row.sku), guide)].filter(Boolean) : []),
        "",
      );
    }
  }
  lines.push("Copiar no cobra. El total guardado no cambia.");
  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

export function attentionSheetText(
  orders: StoreOrder[],
  guides: SizeGuide[] = [],
  canManageOrderMoney = true,
  priceGuides: PriceGuide[] = [],
  costGuides: CostGuide[] = [],
) {
  const queues = attentionQueues(orders, guides, canManageOrderMoney, costGuides);
  const lines = [
    "Por atender · un pedido, un siguiente paso",
    "Esta lista no se recorta por fecha. Copiarla no cobra, no envía el mensaje y no cambia pedidos. Dropi no está conectado: desde aquí no se crea el pedido.",
  ];
  if (queues.some((queue) => queue.rows.some((row) => row.cta === "Marqué leído"))) {
    lines.push("Si el paso es leer el aviso del comprador, el texto va en ese pedido. Marcarlo no envía mensaje.");
  }
  if (queues.some((queue) => queue.rows.some((row) => row.cta === "Marcar aviso"))) {
    lines.push("Si el paso es avisar, el mensaje va en ese pedido. Copiarlo no lo envía.");
  }
  if (queues.some((queue) => queue.rows.some((row) => row.cta === "Anotar número" || row.cta === "Anotar despacho"))) {
    lines.push("Si el paso es anotar el número o el despacho, va el texto para Dropi, con celular y dirección. Copiarlo no crea el pedido.");
  }
  if (queues.some((queue) => queue.rows.some((row) => priceDrift(row.order, priceGuides).length > 0))) {
    lines.push("Si la ficha de hoy no es el precio guardado, van los dos montos en ese pedido. No hay botón para reescribir el precio. Copiarlos no reescribe el total.");
  }
  if (queues.some((queue) => queue.rows.some((row) => costDrift(row.order, costGuides).length > 0))) {
    lines.push("Si la ficha de hoy no es el costo guardado, van las dos cifras en ese pedido. Copiarlas no reescribe lo guardado ni el total.");
  }
  if (queues.some((queue) => queue.rows.some((row) => row.cta === "Usar las cifras de hoy"))) {
    lines.push("Si el paso es usar las cifras de hoy, esta lista no las guarda. El precio y el total guardado no cambian.");
  }
  if (queues.some((queue) => queue.rows.some((row) => row.cta === "Copiar costo y cifras"))) {
    lines.push("Si el paso es copiar costo y cifras, la misma copia anota lo que falta y reemplaza lo que ya no coincide. Esta lista no las guarda. El precio y el total guardado no cambian.");
  }
  if (queues.some((queue) => queue.rows.some((row) => attentionCostAside(row.note, row.order, costGuides, canManageOrderMoney)))) {
    lines.push(
      canManageOrderMoney
        ? "Si el costo va en También, no es el siguiente paso. El botón del pedido lo copia. Esta lista no lo guarda. El precio y el total guardado no cambian."
        : "Si el costo va en También, no es el siguiente paso. Lo copia el propietario. Esta lista no lo guarda. El precio y el total guardado no cambian.",
    );
  }
  lines.push("");
  if (queues.length === 0) {
    lines.push("No hay pedidos esperando un dato o una herramienta.");
  } else {
    for (const queue of queues) {
      lines.push(`${queue.title} (${queue.rows.length})`);
      for (const row of queue.rows) {
        lines.push(attentionRowCopyText(queue.title, row, canManageOrderMoney, priceGuides, costGuides));
        lines.push("");
      }
    }
  }
  lines.push("Copiar no cobra. El total guardado no cambia. No envía el mensaje.");
  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

/** Texto de un solo pedido de la cola Por atender, para copiar a mano. */
export function attentionRowCopyText(
  queueTitle: string,
  row: { order: StoreOrder; note: string; also: string[]; cta: string },
  canManageOrderMoney = true,
  priceGuides: PriceGuide[] = [],
  costGuides: CostGuide[] = [],
): string {
  const place = [row.order.city, row.order.department].filter(Boolean).join(" · ");
  const lines = [
    queueTitle,
    `${row.order.number} · ${row.order.customerName}${place ? ` · ${place}` : ""}`,
    row.note,
  ];
  if (row.also.length > 0) lines.push(`También: ${row.also.join(", ")}.`);
  const costAside = attentionCostAside(row.note, row.order, costGuides, canManageOrderMoney);
  if (costAside) lines.push(costAside);
  lines.push(`Siguiente paso: ${row.cta}.`);
  if (row.cta === "Marqué leído" && row.order.buyerNote?.trim()) {
    lines.push("Aviso del comprador:");
    lines.push(row.order.buyerNote.trim());
  }
  if (row.cta === "Marcar aviso") {
    lines.push("Mensaje para copiar. Copiarlo no lo envía:");
    lines.push(customerMessage(row.order));
  }
  if (row.cta === "Anotar número" || row.cta === "Anotar despacho") {
    lines.push("Texto para Dropi. Copiarlo no crea el pedido:");
    lines.push(dropiHandoffText(row.order));
  }
  const drift = orderPriceStayNote(row.order, priceGuides);
  if (drift) lines.push(drift);
  const costNote = costDriftNote(costDrift(row.order, costGuides));
  if (costNote) lines.push(costNote);
  if ((drift || costNote) && accountHoldNote(row.order.status)) lines.push(accountHoldNote(row.order.status));
  return lines.join("\n").trim();
}

export {
  awaitsDropiNumber,
  canNoteDropiNumber,
  dispatchQueueNote,
  dropiCopyHint,
  dropiNumberHint,
  needsClosedDropiNumber,
  needsIncidenceDropiNumber,
  needsLateDropiNumber,
  normalizeProviderRef,
  prepareDropiError,
  prepareQueueNote,
  readyToCollect,
  readyToDeliver,
  readyToDispatch,
  readyToPrepare,
  readyToResolve,
  resolveIncidenceError,
} from "@/lib/order-dropi-gates";

export type LineEdit = {
  sku: string;
  variant: string;
  nextVariant?: string;
  quantity: number;
};

export type SizeCatalog = {
  variants: string[];
  sizeKind?: SizeKind;
};

export function validateLineEdits(
  order: Pick<StoreOrder, "status" | "lines">,
  drafts: LineEdit[],
  findProduct: (sku: string) => SizeCatalog | null = () => null,
) {
  if (!canEditLines(order)) {
    return { lines: null, error: "Las cantidades solo se corrigen mientras el pedido está pendiente de confirmación." };
  }
  if (drafts.length === 0) return { lines: null, error: "Para anular el pedido usa Cancelar." };
  if (drafts.length > order.lines.length) return { lines: null, error: "No se pueden agregar productos desde aquí." };

  const used = new Set<number>();
  const lines: OrderLine[] = [];
  for (const draft of drafts) {
    if (!Number.isInteger(draft.quantity) || draft.quantity < 1 || draft.quantity > 5) {
      return { lines: null, error: "Cada producto puede pedirse de 1 a 5 unidades." };
    }
    const variant = draft.variant.trim();
    const nextVariant = (draft.nextVariant ?? draft.variant).trim();
    const index = order.lines.findIndex(
      (line, position) => !used.has(position) && line.sku === draft.sku.trim() && (line.variant ?? "") === variant,
    );
    if (index < 0) return { lines: null, error: "Un producto del pedido ya no coincide." };
    used.add(index);
    const current = order.lines[index];
    const product = findProduct(current.sku);
    if (product?.sizeKind && product.variants.length > 0 && !variantFits(product.variants, nextVariant)) {
      return {
        lines: null,
        error: product.sizeKind === "tamano" ? "Elige el tamaño antes de guardar." : "Elige la talla antes de guardar.",
      };
    }
    if (nextVariant === variant) {
      lines.push({ ...current, quantity: draft.quantity });
      continue;
    }
    if (!product?.sizeKind || product.variants.length === 0) {
      return { lines: null, error: "Ese producto no tiene tallas ni tamaños." };
    }
    lines.push({ ...current, quantity: draft.quantity, variant: nextVariant, sizeKind: product.sizeKind });
  }
  const seen = new Set<string>();
  for (const line of lines) {
    const key = `${line.sku}\n${line.variant ?? ""}`;
    if (seen.has(key)) {
      return {
        lines: null,
        error:
          line.sizeKind === "tamano"
            ? "Ese tamaño ya está en el pedido. Cambia la cantidad."
            : line.sizeKind === "talla"
              ? "Esa talla ya está en el pedido. Cambia la cantidad."
              : "Ese producto ya está en el pedido. Cambia la cantidad.",
      };
    }
    seen.add(key);
  }
  return { lines, error: null as string | null };
}

export function validateInternalNote(raw: string) {
  const value = raw.trim();
  if (!value) return { value: null as string | null, error: null as string | null };
  if (value.length > 280) return { value: null, error: "La nota interna puede tener hasta 280 caracteres." };
  return { value, error: null };
}

export function validateProviderRef(raw: string) {
  const value = normalizeProviderRef(raw);
  if (!value) return { value: null as string | null, error: "Escribe el número que te dio Dropi." };
  if (!/^[A-Za-z0-9][A-Za-z0-9._/-]{2,39}$/.test(value)) {
    return { value: null, error: "El número de Dropi usa letras, números y guiones, entre 3 y 40 caracteres." };
  }
  return { value, error: null as string | null };
}

export function actionsFor(order: StoreOrder, guides: SizeGuide[] = []) {
  return listOrderActions(order, { blockConfirm: Boolean(confirmSizeError(order, guides)) });
}
