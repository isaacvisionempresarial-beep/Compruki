export type HighlightPiece =
  | { kind: "heading"; text: string }
  | { kind: "benefit"; title: string; detail: string }
  | { kind: "text"; text: string };
