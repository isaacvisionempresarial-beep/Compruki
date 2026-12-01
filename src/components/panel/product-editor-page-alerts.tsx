"use client";

export function ProductEditorPageAlerts({
  canManageCommerce,
  message,
}: {
  canManageCommerce: boolean;
  message: string | null;
}) {
  return (
    <>
      {!canManageCommerce ? (
        <div className="elevate-1 mb-3 rounded-[14px] border border-line bg-card px-3 py-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Permiso</p>
          <p className="mt-0.5 text-sm text-muted">
            Solo el propietario cambia precio, publicación y SKU. Puedes editar textos, fotos y disponibilidad.
          </p>
        </div>
      ) : null}
      {message ? (
        <p role="status" className="mb-3 rounded-[14px] bg-accent-tint px-3 py-2 text-sm font-medium text-accent-strong">
          {message}
        </p>
      ) : null}
    </>
  );
}
