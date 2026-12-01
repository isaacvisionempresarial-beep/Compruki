"use client";

import Link from "next/link";

export function LookupScreenNav() {
  return (
    <nav aria-label="Vista" className="flex flex-wrap items-center gap-2">
      <Link
        href="/tienda"
        className="inline-flex h-9 items-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark"
      >
        Volver a la tienda
      </Link>
      <Link
        href="/tienda/condiciones"
        title="Leerlas no registra pedido ni cobra."
        className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
      >
        Condiciones
      </Link>
      <Link
        href="/tienda/privacidad"
        title="Leerla no registra pedido ni cobra."
        className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
      >
        Privacidad
      </Link>
    </nav>
  );
}
