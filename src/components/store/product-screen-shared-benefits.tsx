import type { HighlightPiece } from "@/components/store/product-screen-shared-types";

export type HighlightBenefit = Extract<HighlightPiece, { kind: "benefit" }>;

export function HighlightBenefitList({ rows, start }: { rows: HighlightBenefit[]; start: number }) {
  return (
    <ul className="divide-y divide-line overflow-hidden rounded-[14px] border border-line bg-card">
      {rows.map((row) => (
        <li key={`${start}-${row.title}`} className="px-3 py-2">
          <p className="text-sm font-bold text-ink">{row.title}</p>
          <p className="mt-0.5 text-sm leading-5 text-muted">{row.detail}</p>
        </li>
      ))}
    </ul>
  );
}
