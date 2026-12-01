import {
  FAQ_CATEGORIES,
  type FaqCategory,
} from "@/server/tenant-faq-types";

export function buildTenantFaqPayload(input: {
  tenantId: string;
  category: string;
  question: string;
  answer: string;
  keywords?: string;
  enabled?: boolean;
  sortOrder?: number;
}) {
  const category = FAQ_CATEGORIES.has(input.category as FaqCategory)
    ? (input.category as FaqCategory)
    : "general";
  const question = input.question.trim().slice(0, 240);
  const answer = input.answer.trim().slice(0, 1200);
  if (!question || !answer) return { error: "Pregunta y respuesta son obligatorias." as const, payload: null };
  return {
    error: null,
    payload: {
      tenant_id: input.tenantId,
      category,
      question,
      answer,
      keywords: (input.keywords ?? "").trim().slice(0, 400),
      enabled: input.enabled !== false,
      sort_order: Math.max(0, Math.min(9999, Number(input.sortOrder ?? 100) || 100)),
      updated_at: new Date().toISOString(),
    },
  };
}
