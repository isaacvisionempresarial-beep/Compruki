import type { ReactNode } from "react";

export type HighlightPiece =
  | { kind: "heading"; text: string }
  | { kind: "benefit"; title: string; detail: string }
  | { kind: "text"; text: string };

export function highlightPieces(source: string): HighlightPiece[] {
  return source
    .split(/\r?\n\s*\r?\n/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((block) => {
      const singleLine = !/[\r\n]/.test(block);
      const colon = block.indexOf(":");
      if (singleLine && colon > 0 && colon <= 80) {
        const title = block.slice(0, colon).trim();
        const detail = block.slice(colon + 1).trim();
        if (title && detail) return { kind: "benefit", title, detail };
      }
      const words = block.split(/\s+/).filter(Boolean).length;
      if (singleLine && colon === -1 && words <= 7 && block.length <= 60) return { kind: "heading", text: block };
      return { kind: "text", text: block };
    });
}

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