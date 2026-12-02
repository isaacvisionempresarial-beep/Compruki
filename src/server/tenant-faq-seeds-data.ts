import { DROPI_FAQ_SEEDS_ORDERS } from "@/server/tenant-faq-seeds-orders"; import { DROPI_FAQ_SEEDS_SHIPPING } from "@/server/tenant-faq-seeds-shipping";

/** FAQ sugeridas para tienda dropshipping / Dropi (el operador puede editarlas). */
export const DROPI_FAQ_SEEDS = [...DROPI_FAQ_SEEDS_SHIPPING, ...DROPI_FAQ_SEEDS_ORDERS];
