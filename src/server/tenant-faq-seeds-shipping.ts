import { type FaqCategory } from "@/server/tenant-faq-types";

export type FaqSeedEntry = {
  category: FaqCategory;
  question: string;
  answer: string;
  keywords: string;
  sortOrder: number;
};

/** FAQ de envíos y pagos (dropshipping / Dropi). */
export const DROPI_FAQ_SEEDS_SHIPPING: FaqSeedEntry[] = [
  {
    category: "envios",
    question: "¿Cuánto tarda un envío típico?",
    answer:
      "En Colombia los envíos con transportadoras aliadas suelen tomar entre 24 y 72 horas hábiles según ciudad y cobertura. Te confirmamos tiempos al validar tu pedido; no prometemos una fecha fija por chat.",
    keywords: "tarda,demora,24,72,horas,tiempo envio,cuanto demora",
    sortOrder: 21,
  },
  {
    category: "envios",
    question: "¿Cómo hago seguimiento de mi guía?",
    answer:
      "Cuando el pedido sale, te compartimos el número de guía y la transportadora. Con esos datos puedes rastrearlo; si no te llega el número, escríbenos tu pedido y lo revisamos.",
    keywords: "guia,rastreo,tracking,transportadora,seguimiento guia,numero de guia",
    sortOrder: 22,
  },
  {
    category: "envios",
    question: "¿Qué pasa si no estoy en casa para recibir?",
    answer:
      "La transportadora suele reintentar o dejar novedad. Avísanos tu disponibilidad o una dirección/persona alternativa con el número de pedido para coordinar el reintento.",
    keywords: "no estoy,ausente,reintento,novedad,no recibí,no estaba",
    sortOrder: 23,
  },
  {
    category: "envios",
    question: "¿Hacen envíos a mi ciudad o municipio?",
    answer:
      "La cobertura depende de la transportadora del destino. Indícanos ciudad y barrio/municipio con el pedido y te confirmamos si hay cobertura contra entrega o alternativas.",
    keywords: "cobertura,ciudad,municipio,zona,llega a,donde envian",
    sortOrder: 24,
  },
  {
    category: "pagos",
    question: "¿El flete está incluido en el precio?",
    answer:
      "El flete se confirma al armar el pedido. En la ficha el precio publicado es del producto; el envío se acuerda antes de despachar. Nadie cobra por este chat.",
    keywords: "flete,incluido,envio gratis,costo envio,cuanto sale el envio",
    sortOrder: 31,
  },
  {
    category: "pagos",
    question: "¿Puedo pagar anticipado en vez de contra entrega?",
    answer:
      "El canal principal es contra entrega (pagas al recibir). Si necesitas otra forma de pago, un asesor te indica las opciones disponibles para tu pedido.",
    keywords: "anticipado,transferencia,nequi,daviplata,pse,prepago",
    sortOrder: 32,
  },
];
