"use client";

export function CustomerBuyerNoteTools({
  pending,
  canSave,
  error,
}: {
  pending: boolean;
  canSave: boolean;
  error: string | null;
}) {
  return (
    <>
      {error ? (
        <p role="alert" className="mt-2 text-sm font-semibold text-danger">
          {error}
        </p>
      ) : null}
      <nav aria-label="Herramientas" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        <button
          type="submit"
          disabled={pending || !canSave}
          className={`inline-flex h-9 scroll-mb-24 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold ${
            pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed disabled:opacity-55"
          }`}
        >
          {pending ? "Guardando…" : "Guardar aviso"}
        </button>
      </nav>
    </>
  );
}
