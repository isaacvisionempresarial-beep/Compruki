import type { CatalogFieldDiff } from "@/server/catalog-store";

export type PendingApproval = {
  id: string; kind: "pedido" | "borrador" | "pregunta" | "seguimiento"; label: string; detail: string; href?: string; actionable?: boolean;
  preview?: { title: string; body: string; cta: string; applyTarget: string; diffs: CatalogFieldDiff[]; catalogError: string | null; fallbackTitle: string };
  questionPreview?: { question: string; autoReply: string; sku: string };
};
