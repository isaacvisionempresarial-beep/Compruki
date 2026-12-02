import type { HighlightPiece } from "@/components/store/product-screen-shared-types";
export function highlightPiece(block: string): HighlightPiece {
  const singleLine = !/[\r\n]/.test(block), colon = block.indexOf(":");
  if (singleLine && colon > 0 && colon <= 80) {
    const title = block.slice(0, colon).trim(), detail = block.slice(colon + 1).trim();
    if (title && detail) return { kind: "benefit", title, detail };
  }
  const words = block.split(/\s+/).filter(Boolean).length;
  if (singleLine && colon === -1 && words <= 7 && block.length <= 60) return { kind: "heading", text: block };
  return { kind: "text", text: block };
}
