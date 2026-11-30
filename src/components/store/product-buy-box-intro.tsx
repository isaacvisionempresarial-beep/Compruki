import type { PublicProduct } from "@/server/catalog-store";
import { formatCop } from "@/lib/format";

export function ProductBuyBoxIntro({
  product,
  descriptionParagraphs,
  descriptionIsLong,
}: {
  product: PublicProduct;
  descriptionParagraphs: string[];
  descriptionIsLong: boolean;
}) {
  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.1em] text-accent-strong uppercase">
        {product.category ? product.category : "Ficha"}
      </p>
      <h1 className="store-display mt-2 text-[1.75rem] leading-[1.15] font-extrabold tracking-[-0.03em] sm:text-[2rem]">
        {product.title}
      </h1>
      <p className="mt-1 text-xs text-muted">SKU {product.sku}</p>
      {descriptionParagraphs.length > 0 ? (
        <>
          <p className="mt-2 text-sm leading-5 text-muted">
            {descriptionIsLong ? descriptionParagraphs[0] : product.description.trim()}
          </p>
          {descriptionIsLong ? (
            <nav aria-label="Vista" className="mt-2 flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
              <a href="#descripcion" title="Leerla no cambia el precio publicado ni crea un pedido." className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle">
                Leer la descripción completa
              </a>
            </nav>
          ) : null}
          <p className="mt-1 text-xs leading-5 text-muted">Leerla no cambia el precio publicado ni crea un pedido.</p>
        </>
      ) : null}

      <div className="mt-3 rounded-[14px] border border-line bg-card/70 px-3 py-3">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Precio publicado</p>
        <p className="store-display mt-1 text-2xl font-extrabold tracking-tight tabular-nums">{formatCop(product.price)}</p>
        <p className="mt-1 text-xs leading-5 text-muted">Pagas al recibir. Envío aparte. No es dinero cobrado.</p>
      </div>
    </>
  );
}