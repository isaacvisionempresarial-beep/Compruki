"use client";

export function CustomerNoteActions({
  orderNumber,
  href,
  copied,
  onCopy,
}: {
  orderNumber: string;
  href: string | null;
  copied: "ok" | "fail" | null;
  onCopy: () => void;
}) {
  return (
    <>
      <nav aria-label="Consulta" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</span>
        <button
          type="button"
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
          aria-label={`Copiar mensaje de ${orderNumber}`}
          onClick={onCopy}
        >
          {copied === "ok" ? "Mensaje copiado" : "Copiar mensaje"}
        </button>
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            title="Abrirlo no envía el mensaje. El total guardado no cambia."
            className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
          >
            Abrir en WhatsApp
          </a>
        ) : null}
      </nav>
      {copied === "ok" ? (
        <p role="status" className="text-sm text-accent-strong">
          Listo para pegarlo. Desde aquí no se envía ni cambia el total guardado.
        </p>
      ) : null}
      {copied === "fail" ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          No se pudo copiar. El mensaje queda seleccionado para copiarlo a mano.
        </p>
      ) : null}
    </>
  );
}
