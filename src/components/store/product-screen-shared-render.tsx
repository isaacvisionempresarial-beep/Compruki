import type { ReactNode } from "react";
import type { HighlightPiece } from "@/components/store/product-screen-shared-types";
import { HighlightBenefitList, type HighlightBenefit } from "@/components/store/product-screen-shared-benefits";

export function renderHighlightPieces(pieces: HighlightPiece[]) {
  const nodes: ReactNode[] = [];
  let index = 0;
  while (index < pieces.length) {
    const piece = pieces[index];
    if (piece.kind === "heading" || piece.kind === "text") {
      nodes.push(piece.kind === "heading"
        ? <h3 key={index} className="pt-1 text-base font-extrabold tracking-tight">{piece.text}</h3>
        : <p key={index} className="text-sm leading-5 text-muted">{piece.text}</p>);
      index += 1; continue;
    }
    const start = index;
    const rows: HighlightBenefit[] = [];
    while (index < pieces.length && pieces[index].kind === "benefit") rows.push(pieces[index++] as HighlightBenefit);
    nodes.push(<HighlightBenefitList key={start} start={start} rows={rows} />);
  }
  return nodes;
}
