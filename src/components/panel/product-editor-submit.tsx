"use client";

export function ProductEditorSubmit({
  pending,
  canSave,
  fieldsReady,
}: {
  pending: boolean;
  canSave: boolean;
  fieldsReady: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="submit"
        disabled={pending || !canSave}
        className={`inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-4 text-sm font-semibold text-on-dark hover:bg-primary-soft sm:min-w-48 ${
          pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed disabled:opacity-55"
        }`}
      >
        {pending ? "Guardando…" : "Guardar producto"}
      </button>
      {!canSave && !pending ? (
        <span className="text-[11px] text-muted">
          {!fieldsReady ? "Completa nombre, SKU y cifras." : "Sin cambios."}
        </span>
      ) : null}
    </div>
  );
}
