import { order } from "@/lib/commerce-rules-fixtures";
export const previewGuide = { sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 };
export const plannedProducts = [{ sku: "SKU-1", title: "Faja", price: 80_000, cost: 50_000, shipping: 8_000, commissions: 2_000 }];
export const plannedOrders = [
  { number: "P-2060", status: "confirmado" as const, lines: [{ sku: "SKU-1", unitPrice: 80_000, unitCost: 40_000, unitShipping: 8_000, unitCommissions: 2_000 }] },
];
export const SHIFT_ORDERS = [order({ number: "P-2090", status: "confirmado" }), order({ number: "P-2091", status: "entregado", collected: true, actualShipping: 10_000, collectionCost: 3_000 }), order({ number: "P-2092", status: "pendiente_confirmacion" })];
export const PENDING_ONLY = [SHIFT_ORDERS[2]];
export const COSTED_ONLY = [order({ number: "P-2090", status: "confirmado", lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1, unitCost: 50_000, unitShipping: 8_000, unitCommissions: 2_000 }] })];
