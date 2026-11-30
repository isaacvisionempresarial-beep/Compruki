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
import { listOrderActions, type OrderAction } from "@/lib/order-actions";
import {
  attentionCostAside,
  attentionQueues,
} from "@/lib/order-attention";
import {
  closeSpanPhrase,
  listedNumbers,
  orderCountPhrase,
  ordersInSpan,
  resultsByProduct,
  summarizeStoreOrders,
  type CloseBasis,
  type OrderSpan,
} from "@/lib/order-close";
import {
  accountHoldNote,
  adoptCatalogCosts,
  adoptSkuCosts,
  catalogCostMix,
  costShiftPhrase,
  orderMargin,
  orderRealizedMargin,
  readyCostGuide,
  recordedReturnFreight,
  skuCostScope,
  type CostGuide,
} from "@/lib/order-costs";
import {
  costDrift,
  costDriftNote,
  fichaDrift,
  fichaDriftNote,
  orderPriceStayNote,
  priceDrift,
  resultDriftNote,
  storedSkuLines,
  type PriceGuide,
  type StoredSkuLine,
} from "@/lib/order-drift";
import { canEditDelivery, canEditLines } from "@/lib/order-edit-gates";
import { customerMessage } from "@/lib/order-customer";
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

function nameList(numbers: string[]) {
  if (numbers.length <= 1) return numbers[0] ?? "";
  if (numbers.length === 2) return `${numbers[0]} y ${numbers[1]}`;
  return `${numbers.slice(0, -1).join(", ")} y ${numbers[numbers.length - 1]}`;
}

export function skuCostGroups(
  lines: StoredSkuLine[],
  current: { cost: number; shipping: number; commissions: number },
) {
  const drift = fichaDrift(lines, { price: null, ...current });
  const counted: string[] = [];
  const outside: string[] = [];
  const collected: string[] = [];
  for (const number of drift.costNumbers) {
    const line = lines.find((item) => item.number === number);
    const scope = skuCostScope(line?.status);
    if (scope === "fuera") outside.push(number);
    else if (scope === "cuentan") counted.push(number);
    if (line?.status === "entregado" && line.collected) collected.push(number);
  }
  return { counted, outside, collected };
}

function shiftList(rows: Array<{ number: string; before: number | null; after: number }>, bare: boolean) {
  const parts = rows.map((row) => {
    if (bare && row.before !== null) return `de ${formatCop(row.before)} a ${formatCop(row.after)} en ${row.number}`;
    return `${costShiftPhrase(row.before, row.after)} en ${row.number}`;
  });
  if (parts.length <= 1) return parts[0] ?? "";
  if (parts.length === 2) return `${parts[0]} y ${parts[1]}`;
  return `${parts.slice(0, -1).join(", ")} y ${parts[parts.length - 1]}`;
}

function shiftSum(rows: Array<{ before: number | null; after: number }>, plural: string) {
  if (rows.some((row) => row.before === null)) return "";
  const before = rows.reduce((total, row) => total + (row.before ?? 0), 0);
  const after = rows.reduce((total, row) => total + row.after, 0);
  if (before === after) return ` ${plural}, siguen en ${formatCop(after)}.`;
  return ` ${plural}, pasan de ${formatCop(before)} a ${formatCop(after)}.`;
}

type CostPreviewOrder = {
  number: string;
  status?: OrderStatus;
  collected?: boolean;
  total?: number;
  actualShipping?: number;
  collectionCost?: number;
  lines: Array<Pick<OrderLine, "sku" | "unitPrice" | "unitCost" | "unitShipping" | "unitCommissions"> & Partial<Pick<OrderLine, "quantity" | "title">>>;
};

function costPreviewParts(orders: CostPreviewOrder[], sku: string, guide: CostGuide, place: string) {
  const margins: Array<{ number: string; before: number | null; after: number }> = [];
  const open: string[] = [];
  const realized: Array<{ number: string; before: number | null; after: number }> = [];
  const realizedOpen: string[] = [];
  for (const order of orders) {
    if (skuCostScope(order.status) !== "cuentan") continue;
    if (order.lines.some((line) => typeof line.quantity !== "number")) continue;
    const adopted = adoptSkuCosts({ lines: order.lines as OrderLine[], total: order.total ?? 0 }, sku, guide);
    if (adopted.error || adopted.mode !== "reemplazar") continue;
    const current = { ...order, total: order.total ?? 0 } as StoreOrder;
    const next = { ...order, lines: adopted.lines, total: order.total ?? 0 } as StoreOrder;
    const after = orderMargin(next);
    if (after === null) open.push(order.number);
    else margins.push({ number: order.number, before: orderMargin(current), after });
    if (order.status === "entregado" && order.collected) {
      if (typeof order.total !== "number") realizedOpen.push(order.number);
      else {
        const profit = orderRealizedMargin(next);
        if (profit === null) realizedOpen.push(order.number);
        else realized.push({ number: order.number, before: orderRealizedMargin(current), after: profit });
      }
    }
  }
  const countedWhere = place ? ` de ${place}` : "";
  const parts: string[] = [];
  if (margins.length === 1) {
    parts.push(
      `Si copias en los que ya cuentan${countedWhere}, el margen estimado de ${margins[0].number} ${costShiftPhrase(margins[0].before, margins[0].after)}. No es dinero cobrado. El total guardado no cambia.`,
    );
  } else if (margins.length > 1) {
    const everyMove = margins.every((row) => row.before !== null && row.before !== row.after);
    const listed = everyMove ? `pasa ${shiftList(margins, true)}.${shiftSum(margins, "Sumados")}` : `queda así: ${shiftList(margins, false)}.`;
    parts.push(
      `Si copias en los que ya cuentan${countedWhere}, el margen estimado ${listed} No es dinero cobrado. El total guardado no cambia.`,
    );
  }
  if (open.length === 1) {
    parts.push(`${open[0]} no cierra el margen estimado: otra línea no tiene costo, envío o comisiones. El total guardado no cambia.`);
  } else if (open.length > 1) {
    parts.push(`${nameList(open)} no cierran el margen estimado: otra línea no tiene costo, envío o comisiones. El total guardado no cambia.`);
  }
  if (realized.length === 1) {
    parts.push(
      `${realized[0].number} ya está cobrado. Si copias, su utilidad realizada ${costShiftPhrase(realized[0].before, realized[0].after)}, con el flete y el recaudo ya anotados. No es un cobro nuevo. El total guardado no cambia.`,
    );
  } else if (realized.length > 1) {
    const everyMove = realized.every((row) => row.before !== null && row.before !== row.after);
    const listed = everyMove ? `pasa ${shiftList(realized, true)}.${shiftSum(realized, "Sumadas")}` : `queda así: ${shiftList(realized, false)}.`;
    parts.push(
      `${nameList(realized.map((row) => row.number))} ya están cobrados. Si copias, la utilidad realizada ${listed} No es un cobro nuevo. El total guardado no cambia.`,
    );
  }
  if (realizedOpen.length === 1) {
    parts.push(`${realizedOpen[0]} ya está cobrado, pero la utilidad realizada no cierra: falta el costo de otra línea. No es un cobro nuevo. El total guardado no cambia.`);
  } else if (realizedOpen.length > 1) {
    parts.push(
      `${nameList(realizedOpen)} ya están cobrados, pero la utilidad realizada no cierra: falta el costo de otra línea. No es un cobro nuevo. El total guardado no cambia.`,
    );
  }
  return parts;
}

function countedCostShift(orders: StoreOrder[], guides: CostGuide[]) {
  const ready = guides.filter((guide) => readyCostGuide(guide));
  if (ready.length === 0 || orders.length === 0) return null;
  let touchedCollected = false;
  let touched = 0;
  const nextOrders = orders.map((order) => {
    if (skuCostScope(order.status) !== "cuentan") return order;
    let lines = order.lines;
    let changed = false;
    for (const guide of ready) {
      const adopted = adoptSkuCosts({ lines, total: order.total }, guide.sku, guide);
      if (adopted.mode === "reemplazar") {
        lines = adopted.lines;
        changed = true;
      }
    }
    if (!changed) return order;
    touched += 1;
    if (order.status === "entregado" && order.collected) touchedCollected = true;
    return { ...order, lines, total: order.total };
  });
  if (touched === 0) return null;
  const before = summarizeStoreOrders(orders);
  const after = summarizeStoreOrders(nextOrders);
  return {
    touchedCollected,
    marginBefore: before.estimatedMargin.amount,
    marginAfter: after.estimatedMargin.amount,
    realizedBefore: before.realized.amount,
    realizedAfter: after.realized.amount,
  };
}

export function periodCostShiftNote(orders: StoreOrder[], guides: CostGuide[], place = "", rest: StoreOrder[] = []) {
  const here = countedCostShift(orders, guides);
  const away = place ? countedCostShift(rest, guides) : null;
  if (!here && !away) return "";
  const where = place ? ` de ${place}` : "";
  const held = "No suma pendientes, cancelados, en incidencia ni devueltos.";
  const parts: string[] = [];
  if (here) {
    parts.push(
      `Si copias el costo de hoy de cada ficha en los que ya cuentan${where}, el margen estimado ${costShiftPhrase(here.marginBefore, here.marginAfter)}. No es dinero cobrado. El total guardado no cambia. ${held}`,
    );
    if (here.touchedCollected) {
      parts.push(
        `La utilidad realizada ${costShiftPhrase(here.realizedBefore, here.realizedAfter)}. No es un cobro nuevo. El total guardado no cambia.`,
      );
    }
  }
  if (away && place) {
    parts.push(
      `Fuera de ${place}, el margen estimado ${costShiftPhrase(away.marginBefore, away.marginAfter)}. La ficha también copia esos pedidos. Esta vista no guarda el costo. ${held}`,
    );
    if (away.touchedCollected) {
      parts.push(
        `Fuera de ${place}, la utilidad realizada ${costShiftPhrase(away.realizedBefore, away.realizedAfter)}. No es un cobro nuevo. El total guardado no cambia.`,
      );
    }
  }
  return parts.join(" ");
}

export function skuCostPreviewNote(orders: CostPreviewOrder[], sku: string, guide: CostGuide, place = "", rest: CostPreviewOrder[] = []) {
  if (!readyCostGuide(guide)) return "";
  const parts = costPreviewParts(orders, sku, guide, place);
  if (!place) return parts.join(" ");
  const away = costPreviewParts(rest, sku, guide, "");
  if (parts.length === 0 && away.length === 0) return "";
  if (away.length === 0) parts.push("Esta vista no guarda el costo.");
  else parts.push(`Fuera de ${place}: ${away.join(" ")} La ficha también copia esos pedidos. Esta vista no guarda el costo.`);
  return parts.join(" ");
}

export function outsideCostCopyNote(
  lines: StoredSkuLine[],
  current: { cost: number; shipping: number; commissions: number },
) {
  if (!readyCostGuide({ sku: "", cost: current.cost, shipping: current.shipping, commissions: current.commissions })) return "";
  const outside = lines.filter((line) => skuCostScope(line.status) === "fuera");
  const fields: Array<{ key: "unitCost" | "unitShipping" | "unitCommissions"; label: string; today: number }> = [
    { key: "unitCost", label: "el costo", today: current.cost },
    { key: "unitShipping", label: "el envío estimado", today: current.shipping },
    { key: "unitCommissions", label: "las comisiones estimadas", today: current.commissions },
  ];
  const bits: string[] = [];
  const touched = new Set<string>();
  for (const field of fields) {
    const rows = outside.filter((line) => typeof line[field.key] === "number" && line[field.key] !== field.today);
    if (rows.length === 0) continue;
    for (const row of rows) touched.add(row.number);
    const storedValues = [...new Set(rows.map((row) => row[field.key] as number))];
    const who = nameList(rows.map((row) => row.number));
    const verb = rows.length === 1 ? "guarda" : "guardan";
    const move = rows.length === 1 ? "pasaría" : "pasarían";
    const stored = storedValues.length === 1 ? formatCop(storedValues[0]) : "cifras distintas";
    bits.push(`${who} ${verb} ${field.label} en ${stored} y ${move} a ${formatCop(field.today)}`);
  }
  if (bits.length === 0) return "";
  const holds = [
    ...new Set(
      outside
        .filter((line) => touched.has(line.number) && line.status)
        .map((line) => accountHoldNote(line.status as OrderStatus)),
    ),
  ].filter(Boolean);
  const stay = touched.size === 1 ? "Sigue fuera" : "Siguen fuera";
  return `Si copias en los que siguen fuera, ${bits.join(". ")}. ${holds.join(" ")} ${stay}: el margen estimado y la utilidad no se mueven. El precio y el total guardado no cambian.`;
}

export function skuCostGroupNote(groups: { counted: string[]; outside: string[]; collected: string[] }) {
  const parts: string[] = [];
  if (groups.counted.length === 1) {
    parts.push(`${groups.counted[0]} ya cuenta. Si copias el costo de hoy, su margen estimado pasa a usarlo. El total guardado no cambia.`);
  } else if (groups.counted.length > 1) {
    parts.push(`${nameList(groups.counted)} ya cuentan. Si copias el costo de hoy, su margen estimado pasa a usarlo. El total guardado no cambia.`);
  }
  if (groups.collected.length === 1) {
    parts.push(`${groups.collected[0]} ya está cobrado. La utilidad pasa a usar el costo de hoy. No es un cobro nuevo. El total guardado no cambia.`);
  } else if (groups.collected.length > 1) {
    parts.push(`${nameList(groups.collected)} ya están cobrados. La utilidad pasa a usar el costo de hoy. No es un cobro nuevo. El total guardado no cambia.`);
  }
  if (groups.outside.length === 1) {
    parts.push(`${groups.outside[0]} sigue fuera de la cuenta. Copiar el costo no lo mete al margen ni a la utilidad.`);
  } else if (groups.outside.length > 1) {
    parts.push(`${nameList(groups.outside)} siguen fuera de la cuenta. Copiar el costo no los mete al margen ni a la utilidad.`);
  }
  return parts.join(" ");
}

export function catalogDriftText(
  products: Array<{ sku: string; title: string; price: number; cost: number; shipping: number; commissions: number }>,
  orders: Array<{
    number: string;
    status?: OrderStatus;
    collected?: boolean;
    lines: Array<Pick<OrderLine, "sku" | "unitPrice" | "unitCost" | "unitShipping" | "unitCommissions">>;
  }>,
) {
  const blocks: string[] = [];
  for (const product of products) {
    const drift = fichaDrift(storedSkuLines(orders, product.sku), {
      price: product.price,
      cost: product.cost,
      shipping: product.shipping,
      commissions: product.commissions,
    });
    const note = fichaDriftNote(drift, product.price);
    if (!note) continue;
    const numbers = [...new Set([...drift.priceNumbers, ...drift.costNumbers])];
    const plan = skuCostGroupNote(
      skuCostGroups(storedSkuLines(orders, product.sku), {
        cost: product.cost,
        shipping: product.shipping,
        commissions: product.commissions,
      }),
    );
    const preview = skuCostPreviewNote(orders, product.sku, {
      sku: product.sku,
      cost: product.cost,
      shipping: product.shipping,
      commissions: product.commissions,
    });
    const outsideCopy = outsideCostCopyNote(storedSkuLines(orders, product.sku), {
      cost: product.cost,
      shipping: product.shipping,
      commissions: product.commissions,
    });
    blocks.push(
      product.title + " (" + product.sku + ")",
      note,
      ...(plan ? [plan] : []),
      ...(preview ? [preview] : []),
      ...(outsideCopy ? [outsideCopy] : []),
      numbers.length > 0 ? "Pedidos: " + numbers.join(", ") + "." : "",
    );
  }
  if (blocks.length === 0) return "";
  return [
    "Fichas con otro precio o costo guardado",
    "Copiar este texto no cobra, no reescribe los pedidos y no cambia el total guardado. Si el costo guardado es otro, la ficha tiene un botón para los que ya cuentan y otro para los que siguen fuera. Esta lista no lo guarda. Si aparece un margen, es el que quedaría en los que ya cuentan. El precio del pedido no cambia.",
    "Un pedido pendiente o cancelado no entra al margen ni a la utilidad. En incidencia no suma como venta confirmada. Devuelto, el total guardado no entra a la utilidad.",
    "",
    ...blocks,
    "",
    "Guardar la ficha no reescribe lo guardado. No es dinero cobrado.",
  ]
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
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
