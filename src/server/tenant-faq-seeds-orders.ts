import { type FaqSeedEntry } from "@/server/tenant-faq-seeds-shipping";
import { DROPI_FAQ_SEEDS_ORDERS_EXTRA } from "@/server/tenant-faq-seeds-orders-extra";

/** FAQ de pedidos, posventa y general (dropshipping / Dropi). */
export const DROPI_FAQ_SEEDS_ORDERS: FaqSeedEntry[] = [
  {
    category: "pedidos",
    question: "¿Puedo cambiar la dirección después de pedir?",
    answer:
      "Sí, si el pedido aún no fue despachado. Envíanos el número de pedido y la dirección nueva completa (ciudad, barrio, referencia y celular).",
    keywords: "cambiar direccion,otra direccion,actualizar direccion,mudanza",
    sortOrder: 11,
  },
  {
    category: "pedidos",
    question: "¿Puedo cancelar mi pedido?",
    answer:
      "Se puede cancelar si todavía no ha salido a ruta. Pasa el número de pedido y el motivo; un asesor confirma si aún es posible.",
    keywords: "cancelar,anular,ya no quiero,cancelacion",
    sortOrder: 12,
  },
  {
    category: "pedidos",
    question: "¿Confirman el pedido antes de despachar?",
    answer:
      "Sí. Validamos datos y disponibilidad antes de despachar. Mantén tu celular disponible por si necesitamos confirmar dirección o valor a pagar.",
    keywords: "confirmar,confirmacion,validar,antes de enviar,llaman",
    sortOrder: 13,
  },
  ...DROPI_FAQ_SEEDS_ORDERS_EXTRA,
];
