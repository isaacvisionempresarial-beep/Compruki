"use client";

export function QuestionReviewResolveToolsReject({ pending }: { pending: boolean }) {
  return (
    <button
      type="submit" name="decision" value="reject"
      title="Descartarla no escribe en la ficha ni cobra."
      disabled={pending}
      className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle disabled:opacity-55"
    >
      {pending ? "…" : "Descartar"}
    </button>
  );
}
