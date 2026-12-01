export type FaqCategory =
  | "pedidos"
  | "envios"
  | "pagos"
  | "horarios"
  | "postventa"
  | "general";

export type TenantFaqEntry = {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
  keywords: string;
  enabled: boolean;
  sortOrder: number;
  updatedAt: string;
};

export const FAQ_CATEGORIES = new Set<FaqCategory>([
  "pedidos",
  "envios",
  "pagos",
  "horarios",
  "postventa",
  "general",
]);
