import { order } from "@/lib/commerce-rules-fixtures";
export const PENDING = order({ status: "pendiente_confirmacion", number: "P-2033" });
export const BARE = order({ status: "confirmado", lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1 }] });
export const CONFIRMED = order({ status: "confirmado", number: "P-2034" });
export const COST = [{ sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 }];
export const PRICE_HAS = ["hoy está en $90.000", "P-2034 guardó $80.000", "siguen con el precio guardado", "No es dinero cobrado."];
export const COST_HAS = ["hoy tiene el costo en $50.000", "P-2034 guardó el costo en $40.000", "El total guardado no cambia."];
