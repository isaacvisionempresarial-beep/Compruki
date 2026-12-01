import Link from "next/link";

export function StoreHomeHeroCtas({ contactHref }: { contactHref: string | null }) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-2">
      <a
        href="#catalogo-publicado"
        title="Verlos no cambia los precios publicados ni crea un pedido."
        className="inline-flex h-10 items-center rounded-[12px] bg-primary px-4 text-sm font-semibold text-on-dark transition-[background-color,transform] hover:bg-primary-soft active:translate-y-px"
      >
        Ver productos
      </a>
      <Link
        href="/tienda/consultar"
        title="Consultar no cobra ni cambia el total guardado."
        className="inline-flex h-10 items-center rounded-[12px] border border-line bg-card/90 px-3.5 text-sm font-semibold text-ink transition-colors hover:bg-card"
      >
        Consultar pedido
      </Link>
      {contactHref ? (
        <a
          href={contactHref}
          target="_blank"
          rel="noopener noreferrer"
          title="Abre WhatsApp a mano. Compruki no envía."
          className="inline-flex h-10 items-center rounded-[12px] border border-line bg-card/90 px-3.5 text-sm font-semibold text-ink transition-colors hover:bg-card"
        >
          WhatsApp
        </a>
      ) : null}
    </div>
  );
}
