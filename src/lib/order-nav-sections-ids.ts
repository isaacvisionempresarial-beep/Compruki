const SECTION_IDS = [
  "pedido-resumen",
  "pedido-lectura",
  "pedido-preparar",
  "pedido-mensaje",
  "pedido-posventa",
  "pedido-crm",
  "pedido-herramientas",
  "pedido-productos",
  "pedido-entrega",
  "pedido-dropi",
  "pedido-avisos",
  "pedido-historial",
] as const;

export type OrderDetailSectionId = (typeof SECTION_IDS)[number];

export const ORDER_DETAIL_SECTION_IDS: readonly OrderDetailSectionId[] = SECTION_IDS;
