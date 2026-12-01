import type { StoredSkuLine } from "@/lib/order-drift";
import { order } from "@/lib/commerce-rules-fixtures";

export const PREVIEW_GUIDE = { sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 };

const FREIGHT = { unitShipping: 8_000, unitCommissions: 2_000 };

export const OUTSIDE_COPY_ROWS: StoredSkuLine[] = [
  { number: "P-2100", status: "pendiente_confirmacion", unitPrice: 80_000, unitCost: 40_000, ...FREIGHT },
  { number: "P-2101", status: "cancelado", unitPrice: 80_000, unitCost: 30_000, ...FREIGHT },
  { number: "P-2102", status: "confirmado", unitPrice: 80_000, unitCost: 40_000, ...FREIGHT },
  { number: "P-2103", status: "devuelto", unitPrice: 80_000, ...FREIGHT },
];
export function outsideRestOrders() {
  return [
    order({ number: "P-2093", status: "confirmado" }),
    order({ number: "P-2094", status: "entregado", collected: true, actualShipping: 10_000, collectionCost: 3_000 }),
    order({ number: "P-2095", status: "cancelado" }),
  ];
}

export function onlyAwayOrder() {
  return order({ number: "P-2096", status: "confirmado", lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1, unitCost: 50_000, ...FREIGHT }] });
}
