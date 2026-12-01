"use client";

import Link from "next/link";

export function ConfirmationCareNav() {
  return (
    <nav aria-label="Vista" className="flex flex-wrap items-center gap-2 pt-0.5">
      <Link
        href="/tienda"
        title="Volver no cobra. El total guardado no cambia."
        className="inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark"
      >
        Volver a la tienda
      </Link>
      <Link
        href="/tienda/condiciones"
        title="Leerlas no cobra. El total guardado no cambia."
        className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
      >
        Condiciones
      </Link>
    </nav>
  );
}
