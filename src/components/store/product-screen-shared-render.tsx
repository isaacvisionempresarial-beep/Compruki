import type { ReactNode } from "react";
import type { HighlightPiece } from "@/components/store/product-screen-shared-types";
import { HighlightBenefitList, type HighlightBenefit } from "@/components/store/product-screen-shared-benefits";
import { HighlightTextPiece } from "@/components/store/product-screen-shared-text-piece";

export function renderHighlightPieces(pieces: HighlightPiece[]) {
  const nodes: ReactNode[] = []; let index = 0;
  while (index < pieces.length) {
    const piece = pieces[index];
    if (piece.kind !== "benefit") { nodes.push(<HighlightTextPiece key={index} piece={piece} />); index += 1; continue; }
    const start = index; while (index < pieces.length && pieces[index].kind === "benefit") index += 1;
    nodes.push(<HighlightBenefitList key={start} start={start} rows={pieces.slice(start, index) as HighlightBenefit[]} />);
  }
  return nodes;
}
