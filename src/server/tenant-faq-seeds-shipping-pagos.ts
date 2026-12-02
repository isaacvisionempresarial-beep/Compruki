import type { FaqSeedEntry } from "@/server/tenant-faq-seeds-shipping-types";

export const DROPI_FAQ_SEEDS_PAGOS: FaqSeedEntry[] = [
  {
    category: "pagos", question: "¿El flete está incluido en el precio?", keywords: "flete,incluido,envio gratis,costo envio,cuanto sale el envio", sortOrder: 31,
    answer: "El flete se confirma al armar el pedido. En la ficha el precio publicado es del producto; el envío se acuerda antes de despachar. Nadie cobra por este chat.",
  },
  {
    category: "pagos", question: "¿Puedo pagar anticipado en vez de contra entrega?", keywords: "anticipado,transferencia,nequi,daviplata,pse,prepago", sortOrder: 32,
    answer: "El canal principal es contra entrega (pagas al recibir). Si necesitas otra forma de pago, un asesor te indica las opciones disponibles para tu pedido.",
  },
];
