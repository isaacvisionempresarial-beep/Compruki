import Link from "next/link";

export function OrderCrmPanelFormTools({ waHref }: { waHref: string | null }) {
  return (
    <nav aria-label="Herramientas" className="flex flex-wrap items-center gap-2">
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
      <button
        type="submit"
        title="Guardarlo no envía WhatsApp."
        className="inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark hover:bg-primary-soft"
      >
        Crear seguimiento
      </button>
      <Link
        href="/panel/clientes"
        className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
      >
        Ver clientes
      </Link>
      {waHref ? (
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          title="Abre WhatsApp. Compruki no envía."
          className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
        >
          Abrir WhatsApp
        </a>
      ) : null}
    </nav>
  );
}