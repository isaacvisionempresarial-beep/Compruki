import type { StoredSkuLine } from "@/lib/order-drift";

export const PREVIEW_GUIDE = { sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 };

const FREIGHT = { unitShipping: 8_000, unitCommissions: 2_000 };

export const OUTSIDE_COPY_ROWS: StoredSkuLine[] = [
  { number: "P-2100", status: "pendiente_confirmacion", unitPrice: 80_000, unitCost: 40_000, ...FREIGHT },
  { number: "P-2101", status: "cancelado", unitPrice: 80_000, unitCost: 30_000, ...FREIGHT },
  { number: "P-2102", status: "confirmado", unitPrice: 80_000, unitCost: 40_000, ...FREIGHT },
  { number: "P-2103", status: "devuelto", unitPrice: 80_000, ...FREIGHT },
];