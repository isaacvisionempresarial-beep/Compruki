import type { PublicProduct } from "@/server/catalog-store";
type Props = { product: PublicProduct; descriptionParagraphs: string[]; descriptionIsLong: boolean };
export function ProductBuyBoxIntroDescription({ product, descriptionParagraphs, descriptionIsLong }: Props) {
  if (descriptionParagraphs.length === 0) return null;
  return (
    <>
      <p className="mt-2 text-sm leading-5 text-muted">{descriptionIsLong ? descriptionParagraphs[0] : product.description.trim()}</p>
      {descriptionIsLong ? <nav aria-label="Vista" className="mt-2 flex flex-wrap items-center gap-2"><span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span><a href="#descripcion" title="Leerla no cambia el precio publicado ni crea un pedido." className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle">Leer la descripción completa</a></nav> : null}
      <p className="mt-1 text-xs leading-5 text-muted">Leerla no cambia el precio publicado ni crea un pedido.</p>
    </>
  );
}
