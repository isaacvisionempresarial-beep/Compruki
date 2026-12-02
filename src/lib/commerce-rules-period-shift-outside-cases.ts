import type { StoredSkuLine } from "@/lib/order-drift";
import { order } from "@/lib/commerce-rules-fixtures";
export const PREVIEW_GUIDE = { sku: "SKU-1", cost: 50000, shipping: 8000, commissions: 2000 };
const FREIGHT = { unitShipping: 8000, unitCommissions: 2000 };
export const OUTSIDE_COPY_ROWS: StoredSkuLine[] = [ { number: "P-2100", status: "pendiente_confirmacion", unitPrice: 80000, unitCost: 40000, ...FREIGHT }, { number: "P-2101", status: "cancelado", unitPrice: 80000, unitCost: 30000, ...FREIGHT }, { number: "P-2102", status: "confirmado", unitPrice: 80000, unitCost: 40000, ...FREIGHT }, { number: "P-2103", status: "devuelto", unitPrice: 80000, ...FREIGHT }, ];
export function outsideRestOrders() { return [order({ number: "P-2093", status: "confirmado" }), order({ number: "P-2094", status: "entregado", collected: true, actualShipping: 10000, collectionCost: 3000 }), order({ number: "P-2095", status: "cancelado" })]; }
export function onlyAwayOrder() { return order({ number: "P-2096", status: "confirmado", lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80000, quantity: 1, unitCost: 50000, ...FREIGHT }] }); }
