import type { HighlightPiece } from "@/components/store/product-screen-shared-types";

export function HighlightTextPiece({ piece }: { piece: Exclude<HighlightPiece, { kind: "benefit" }> }) {
  return piece.kind === "heading"
    ? <h3 className="pt-1 text-base font-extrabold tracking-tight">{piece.text}</h3>
    : <p className="text-sm leading-5 text-muted">{piece.text}</p>;
}
