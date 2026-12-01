import Link from "next/link";
import { QuestionReviewForm } from "@/components/panel/question-review-form";
import { PendingApprovalsDraftForm } from "@/components/panel/pending-approvals-draft-form";
import type { PendingApprovalRowProps } from "@/components/panel/pending-approvals-row-props";

export function PendingApprovalRowBody({ item, canApproveCatalog }: PendingApprovalRowProps) {
  if (item.kind === "borrador" && item.preview) return <PendingApprovalsDraftForm id={item.id} preview={item.preview} approveDisabled={Boolean(item.preview.catalogError)} canApproveCatalog={canApproveCatalog} />;
  if (item.kind === "pregunta" && item.questionPreview) return <QuestionReviewForm id={item.id} preview={item.questionPreview} canApproveCatalog={canApproveCatalog} />;
  if (item.kind !== "seguimiento") return null;
  return (
    <nav aria-label="Vista" className="mt-2 flex flex-wrap items-center gap-2">
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span><Link href="/panel/clientes" className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle">Abrir Clientes</Link>
    </nav>
  );
}
