import Link from "next/link";
import type { PublicProduct } from "@/server/catalog-store";

export function ProductScreenHeader({ product }: { product: PublicProduct }) {
  return (
    <div className="store-rise" style={{ animationDelay: "40ms" }}>
      <nav className="flex items-center gap-2 overflow-hidden text-xs text-muted whitespace-nowrap" aria-label="Ruta">
        <span>Inicio</span>
        <span aria-hidden="true">/</span>
        {product.category ? (
          <>
            <span>{product.category}</span>
            <span aria-hidden="true">/</span>
          </>
        ) : null}
        <strong className="truncate font-bold text-ink">{product.title}</strong>
      </nav>
      <nav aria-label="Vista" className="mt-2 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
        <Link
          href="/tienda"
          title="Volver al inicio no registra pedido ni cobra."
          className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
        >
          Volver a la tienda
        </Link>
      </nav>
      <p className="mt-2 text-xs leading-5 text-muted">Volver no registra pedido ni cobra.</p>
    </div>
  );
}