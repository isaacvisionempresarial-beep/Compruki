"use client";

export function ConfirmationDeliveryTools({
  pending,
  canSave,
  error,
  previewText,
}: {
  pending: boolean;
  canSave: boolean;
  error: string | null;
  previewText: string | null;
}) {
  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Pago</p>
      <p className="mt-0.5 text-sm font-semibold">Pago contra entrega</p>
      <p className="mt-0.5 text-xs leading-5 text-muted">
        Guardar la entrega no cobra. El total guardado no cambia. Pagas al recibir.
      </p>
      {previewText ? (
        <details>
          <summary className="cursor-pointer">
            <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
            <span className="mt-0.5 block text-sm font-semibold text-muted">Vista previa al guardar</span>
          </summary>
          <p className="mt-1 text-xs leading-5 text-muted"> El total guardado no cambia.</p>
          <p className="mt-2 text-sm leading-5 whitespace-pre-line text-muted">{previewText}</p>
        </details>
      ) : null}
      {error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {error}
        </p>
      ) : null}
      <nav aria-label="Herramientas" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        <button
          type="submit"
          title="Guardar la entrega no cobra. El total guardado no cambia."
          disabled={pending || !canSave}
          className={`inline-flex h-9 scroll-mb-24 items-center justify-center rounded-[10px] bg-accent px-3 text-sm font-extrabold text-primary-dark ${
            pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed disabled:opacity-55"
          }`}
        >
          {pending ? "Guardando…" : "Guardar entrega"}
        </button>
      </nav>
    </>
  );
}
