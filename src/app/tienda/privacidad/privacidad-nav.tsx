import Link from "next/link";

export function PrivacyNav() {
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
        className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold hover:bg-subtle"
      >
        Condiciones
      </Link>
      <Link
        href="/tienda/cuenta"
        className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold hover:bg-subtle"
      >
        Tu cuenta
      </Link>
    </nav>
  );
}
