import type { QuestionReviewPreview } from "@/components/panel/question-review-form-shared";

export function QuestionReviewPreviewBox({ preview, seed }: { preview: QuestionReviewPreview; seed: string }) {
  return (
    <div className="rounded-[10px] border border-line bg-canvas px-3 py-2 text-xs leading-5">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Pregunta</p>
      <p className="mt-0.5 text-ink">{preview.question}</p>
      <p className="mt-1 text-[10px] text-muted">SKU {preview.sku}</p>
      {seed ? (
        <>
          <p className="mt-2 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Auto de ficha</p>
          <p className="mt-0.5 text-muted">{seed}</p>
        </>
      ) : preview.autoReply ? (
        <>
          <p className="mt-2 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Auto</p>
          <p className="mt-0.5 text-muted">{preview.autoReply}</p>
        </>
      ) : null}
    </div>
  );
}