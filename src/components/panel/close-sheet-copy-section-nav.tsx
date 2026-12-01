"use client";

export function CloseSheetCopySectionNav({ copied, showAll, onCopy, onToggle }: {
  copied: "ok" | "fail" | null;
  showAll: boolean;
  onCopy: () => void;
  onToggle: () => void;
}) {
  return (
    <nav aria-label="Consulta" className="mt-2 flex flex-wrap items-center gap-2">
      <button
        type="button" title="No crea el pedido en Dropi."
        className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
        onClick={onCopy}
      >
        {copied === "ok" ? "Cierre copiado" : "Copiar cierre completo"}
      </button>
      <button
        type="button"
        className="inline-flex h-9 items-center rounded-[10px] px-3 text-sm font-semibold text-muted underline-offset-2 hover:underline"
        onClick={onToggle}
      >
        {showAll ? "Ocultar texto" : "Ver texto completo"}
      </button>
    </nav>
  );
}