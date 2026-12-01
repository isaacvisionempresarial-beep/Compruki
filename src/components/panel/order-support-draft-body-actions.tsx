"use client";

export function OrderSupportDraftBodyActions({
  copied,
  waHref,
  onCopyNote,
}: {
  copied: "ok" | "fail" | null;
  waHref: string | null;
  onCopyNote: () => void;
}) {
  return (
    <>
      <nav aria-label="Herramientas" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        <button
          type="button"
          title="Copiarlo no envía el mensaje."
          onClick={onCopyNote}
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
        >
          {copied === "ok" ? "Aviso copiado" : "Copiar aviso"}
        </button>
        {waHref ? (
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            title="Abre WhatsApp con el aviso. Compruki no envía ni resuelve."
            className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
          >
            Abrir WhatsApp
          </a>
        ) : null}
      </nav>
      {!waHref ? (
        <p className="text-xs text-muted">
          Sin celular válido (10 dígitos que empiecen en 3) no se arma el enlace de WhatsApp.
        </p>
      ) : null}
      {copied === "ok" ? (
        <p role="status" className="text-xs text-accent-strong">
          Listo para pegarlo. Desde aquí no se envía ni se resuelve.
        </p>
      ) : null}
      {copied === "fail" ? (
        <p role="alert" className="text-xs text-danger">
          No se pudo copiar.
        </p>
      ) : null}
    </>
  );
}
