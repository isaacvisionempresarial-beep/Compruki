import { order } from "@/lib/commerce-rules-fixtures";
const NOTIFIED = "2026-11-20T16:00:00.000Z";
export const TODAY_COST = [{ sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 }];
export const SAME_COST = [{ sku: "SKU-1", cost: 40_000, shipping: 8_000, commissions: 2_000 }];
export const QUIET = order({ status: "entregado", collected: true, number: "P-2035", providerRef: "DP-35", customerNotifiedAt: NOTIFIED });
export const READY = order({ status: "confirmado", number: "P-2036", providerRef: "DP-36", customerNotifiedAt: NOTIFIED, id: "66666666-6666-4666-8666-666666666666" });
export const MIXED_HAS = ["Siguiente paso: Preparar paquete.", "También: costo de hoy.", "Si el costo va en También, no es el siguiente paso", "Ese costo no es el siguiente paso", "Si las usas, el margen estimado de este pedido pasa de $30.000 a $20.000", "Este pedido ya cuenta", "El botón del pedido lo copia. Esta lista no lo guarda."];
