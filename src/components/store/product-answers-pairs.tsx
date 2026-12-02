export function ProductAnswersPairs({ pairs }: { pairs: { question: string; answer: string }[] }) {
  if (pairs.length === 0) return null;
  return (
    <ul className="mt-2 divide-y divide-line overflow-hidden rounded-[14px] border border-line bg-canvas">
      {pairs.map((pair) => <li key={`${pair.question}-${pair.answer}`} className="px-3 py-2"><p className="text-sm font-bold text-ink">{pair.question}</p><p className="mt-0.5 text-sm leading-5 text-muted">{pair.answer}</p></li>)}
    </ul>
  );
}
