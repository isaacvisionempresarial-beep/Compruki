import { type FaqSeedEntry } from "@/server/tenant-faq-seeds-shipping";

/** FAQ de posventa y general (dropshipping / Dropi). */
export const DROPI_FAQ_SEEDS_ORDERS_EXTRA: FaqSeedEntry[] = [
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
