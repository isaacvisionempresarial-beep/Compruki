export function QuestionReviewPreviewBoxAuto({ seed, autoReply }: { seed: string; autoReply?: string | null }) {
  const text = seed || autoReply;
  if (!text) return null;
  return (
    <>
      <p className="mt-2 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">{seed ? "Auto de ficha" : "Auto"}</p><p className="mt-0.5 text-muted">{text}</p>
    </>
  );
}
