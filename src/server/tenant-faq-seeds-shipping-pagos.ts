import type { FaqSeedEntry } from "@/server/tenant-faq-seeds-shipping-types";

export const DROPI_FAQ_SEEDS_PAGOS: FaqSeedEntry[] = [
  {
    category: "pagos",
    question: "¿El flete está incluido en el precio?",
    keywords: "flete,incluido,envio gratis,costo envio,cuanto sale el envio",
    sortOrder: 31,
    answer:
      "Sí. El envío está incluido en el precio publicado. Pagas ese total al recibir; no se suma flete aparte. Nadie cobra por este chat.",
  },
  {
    category: "pagos",
    question: "¿Puedo pagar anticipado en vez de contra entrega?",
    keywords: "anticipado,transferencia,nequi,daviplata,pse,prepago",
    sortOrder: 32,
    answer:
      "El canal principal es contra entrega (pagas al recibir). Si necesitas otra forma de pago, un asesor te indica las opciones disponibles para tu pedido.",
  },
  {
    category: "pagos",
    question: "¿Cómo funcionan los puntos Compruki?",
    keywords: "puntos,punto,canjear,canje,acumular,saldo puntos,rewards,fidelidad",
    sortOrder: 33,
    answer:
      "Ganas puntos cuando tu pedido queda entregado y cobrado. Se calculan sobre el valor del producto. Luego puedes canjearlos en una compra nueva desde la tienda (Tu cuenta / Pagar) y bajan el total al recibir. Si hay devolución, los puntos de esa compra se revierten.",
  },
  {
    category: "pagos",
    question: "¿Hay descuento si pido varios productos juntos?",
    keywords: "descuento,juntos,mismo envio,compra agrupada,agrupar,varios productos,combo envio",
    sortOrder: 34,
    answer:
      "Sí. Si agregas otro producto que sale en el mismo envío, aplica un descuento por cada unidad adicional (compra agrupada). El valor lo define la tienda: puede ser un monto fijo o un porcentaje entre 5% y 10% sobre el valor del producto. En el carrito y al pagar ves el descuento exacto. Nadie cobra por este chat.",
  },
];

