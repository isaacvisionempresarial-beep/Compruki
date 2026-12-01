"use client";

export function AttentionSheetFullCopyNav({
  copied,
  showAll,
  onCopy,
  onToggleShowAll,
}: {
  copied: boolean;
  showAll: boolean;
  onCopy: () => void;
  onToggleShowAll: () => void;
}) {
  return (
    <nav aria-label="Cola completa" className="mt-2 flex flex-wrap items-center gap-2">
      <button
        type="button"
        className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold hover:bg-subtle"
        onClick={onCopy}
      >
        {copied ? "Cola completa copiada" : "Copiar cola completa"}
      </button>
      <button
        type="button"
        className="inline-flex h-9 items-center rounded-[10px] px-3 text-sm font-semibold text-muted underline-offset-2 hover:underline"
        onClick={onToggleShowAll}
      >
        {showAll ? "Ocultar texto" : "Ver texto completo"}
      </button>
    </nav>
  );
}
