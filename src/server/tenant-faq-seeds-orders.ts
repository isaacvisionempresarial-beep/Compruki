import { type FaqSeedEntry } from "@/server/tenant-faq-seeds-shipping";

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
  {
    category: "postventa",
    question: "¿Qué pasa si el pedido es devuelto?",
    answer:
      "Si no se entrega, el paquete puede volver a bodega. Escríbenos el número de pedido y te orientamos sobre reenvío o cierre del caso. No resolvemos cobros por este chat.",
    keywords: "devuelto,devolucion,retorno,no entregado,vuelve",
    sortOrder: 51,
  },
  {
    category: "postventa",
    question: "¿El producto viene sellado / es original?",
    answer:
      "Despachamos productos según la ficha publicada. Si algo llega incompleto o dañado, envíanos foto, número de pedido y descripción para revisión de posventa.",
    keywords: "original,sellado,falso,calidad,nuevo,garantia producto",
    sortOrder: 52,
  },
  {
    category: "general",
    question: "¿Son una tienda dropshipping?",
    answer:
      "Somos una tienda online: alistamos y despachamos con aliados logísticos. El pedido lo gestionas con nosotros por este chat y el panel; no cobramos aquí.",
    keywords: "dropi,dropshipping,proveedor,bodega,quien envia",
    sortOrder: 5,
  },
  {
    category: "general",
    question: "¿Puedo pedir varios productos en un solo envío?",
    answer:
      "Sí, según stock y destino. Indica los productos o el número de pedido y confirmamos si van juntos o en despachos separados.",
    keywords: "varios,juntos,mismo envio,combo,mas de uno",
    sortOrder: 6,
  },
];
