import type { ReactNode } from "react";
import type { HighlightPiece } from "@/components/store/product-screen-shared-types";

export function renderHighlightPieces(pieces: HighlightPiece[]) {
  const nodes: ReactNode[] = [];
  let index = 0;
  while (index < pieces.length) {
    const piece = pieces[index];
    if (piece.kind === "heading") {
      nodes.push(
        <h3 key={index} className="pt-1 text-base font-extrabold tracking-tight">
          {piece.text}
        </h3>,
      );
      index += 1;
      continue;
    }
    if (piece.kind === "text") {
      nodes.push(
        <p key={index} className="text-sm leading-5 text-muted">
          {piece.text}
        </p>,
      );
      index += 1;
      continue;
    }
    const start = index;
    const rows: Extract<HighlightPiece, { kind: "benefit" }>[] = [];
    while (index < pieces.length && pieces[index].kind === "benefit") {
      rows.push(pieces[index] as Extract<HighlightPiece, { kind: "benefit" }>);
      index += 1;
    }
    nodes.push(
      <ul key={start} className="divide-y divide-line overflow-hidden rounded-[14px] border border-line bg-card">
        {rows.map((row) => (
          <li key={`${start}-${row.title}`} className="px-3 py-2">
            <p className="text-sm font-bold text-ink">{row.title}</p>
            <p className="mt-0.5 text-sm leading-5 text-muted">{row.detail}</p>
          </li>
        ))}
      </ul>,
    );
  }
  return nodes;
}
