import { ProductDescriptionSectionNav } from "@/components/store/product-description-section-nav";
export function ProductDescriptionSection({ descriptionIsLong, descriptionParagraphs }: { descriptionIsLong: boolean; descriptionParagraphs: string[] }) {
  if (!descriptionIsLong) return null;
  return (
    <section id="descripcion" style={{ animationDelay: "240ms" }} aria-label="Descripción" className="store-rise elevate-1 mt-3 scroll-mt-16 rounded-[14px] border border-line bg-card px-3 py-3">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Texto</p><h2 className="mt-0.5 text-base font-extrabold tracking-tight">Descripción</h2>
      <p className="mt-1 max-w-xl text-xs leading-5 text-muted">Leerla no cambia el precio publicado ni crea un pedido.</p>
      <div className="mt-2 max-w-2xl space-y-2 text-sm leading-5 text-muted">{descriptionParagraphs.map((paragraph, index) => <p key={`${index}-${paragraph.slice(0, 16)}`}>{paragraph}</p>)}</div>
      <ProductDescriptionSectionNav />
    </section>
  );
}
export { ProductScreenFooterNav } from "@/components/store/product-screen-footer-nav";
