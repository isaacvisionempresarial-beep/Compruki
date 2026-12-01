import type { ReactNode } from "react";

export function PreservedFilterInputs({ q = "", categoria = "", sku = "" }: { q?: string; categoria?: string; sku?: string }) {
  return (
    <>
      {q ? <input type="hidden" name="q" value={q} /> : null}
      {categoria ? <input type="hidden" name="categoria" value={categoria} /> : null}
      {sku ? <input type="hidden" name="sku" value={sku} /> : null}
    </>
  );
}

export function PanelFormSubmit({ enabled, title, children }: { enabled: boolean; title?: string; children: ReactNode }) {
  return (
    <nav aria-label="Consulta" className="flex flex-wrap items-end gap-2">
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</span>
      <button type="submit" title={title} disabled={!enabled} className="inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-4 text-sm font-semibold text-on-dark hover:bg-primary-soft disabled:opacity-55">{children}</button>
    </nav>
  );
}
