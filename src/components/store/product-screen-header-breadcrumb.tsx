import type { PublicProduct } from "@/server/catalog-store";
export function ProductScreenHeaderBreadcrumb({ product }: { product: PublicProduct }) {
  return (
    <nav className="flex items-center gap-2 overflow-hidden text-xs text-muted whitespace-nowrap" aria-label="Ruta">
      <span>Inicio</span><span aria-hidden="true">/</span>
      {product.category ? <><span>{product.category}</span><span aria-hidden="true">/</span></> : null}
      <strong className="truncate font-bold text-ink">{product.title}</strong>
    </nav>
  ); }
