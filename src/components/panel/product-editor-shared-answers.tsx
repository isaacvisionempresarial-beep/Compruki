import { formatAnswersForDisplay } from "@/lib/product-answers";

export function AnswersBuyerPreview({ answers }: { answers: string }) {
  const display = formatAnswersForDisplay(answers);
  if (!display.prose && display.pairs.length === 0) return null;

  return (
    <div className="mt-1.5 rounded-[8px] border border-line bg-canvas px-2 py-1.5">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista comprador</p>
      {display.prose ? (
        <p className="mt-1 text-[11px] leading-snug whitespace-pre-line text-ink">{display.prose}</p>
      ) : null}
      {display.pairs.length > 0 ? (
        <ul className="mt-1 divide-y divide-line overflow-hidden rounded-[6px] border border-line bg-card">
          {display.pairs.map((pair) => (
            <li key={`${pair.question}-${pair.answer}`} className="px-2 py-1">
              <p className="text-[11px] font-bold text-ink">{pair.question}</p>
              <p className="text-[11px] leading-snug text-muted">{pair.answer}</p>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
