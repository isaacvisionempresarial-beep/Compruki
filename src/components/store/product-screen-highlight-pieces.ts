import type { HighlightPiece } from "@/components/store/product-screen-shared-types"; import { highlightPiece } from "@/components/store/product-screen-highlight-piece";
export function highlightPieces(source: string): HighlightPiece[] {
  return source.split(/\r?\n\s*\r?\n/).map((part) => part.trim()).filter(Boolean).map((block) => highlightPiece(block));
}
