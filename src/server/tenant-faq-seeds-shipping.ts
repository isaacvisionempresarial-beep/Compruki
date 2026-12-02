import { DROPI_FAQ_SEEDS_PAGOS } from "@/server/tenant-faq-seeds-shipping-pagos";
import { DROPI_FAQ_SEEDS_SHIPPING_MORE } from "@/server/tenant-faq-seeds-shipping-more";
import type { FaqSeedEntry } from "@/server/tenant-faq-seeds-shipping-types";
export type { FaqSeedEntry } from "@/server/tenant-faq-seeds-shipping-types";
/** FAQ de envíos y pagos (dropshipping / Dropi). */
export const DROPI_FAQ_SEEDS_SHIPPING: FaqSeedEntry[] = [
  { category: "envios", sortOrder: 21, question: "¿Cuánto tarda un envío típico?",
    answer: "En Colombia los envíos con transportadoras aliadas suelen tomar entre 24 y 72 horas hábiles según ciudad y cobertura. Te confirmamos tiempos al validar tu pedido; no prometemos una fecha fija por chat.",
    keywords: "tarda,demora,24,72,horas,tiempo envio,cuanto demora" },
  ...DROPI_FAQ_SEEDS_SHIPPING_MORE,
  ...DROPI_FAQ_SEEDS_PAGOS,
];
