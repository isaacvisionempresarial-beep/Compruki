import { type HighlightPiece, renderHighlightPieces } from "@/components/store/product-screen-shared";

export { ProductBeforeOrderSections } from "@/components/store/product-before-order-sections";
export {
  ProductDescriptionSection,
  ProductScreenFooterNav,
} from "@/components/store/product-description-section";

export function ProductHighlightsSection({ pieces }: { pieces: HighlightPiece[] }) {
  if (pieces.length === 0) return null;
  return (
    <section
      id="lo-especial"
      className="store-rise elevate-1 mt-3 scroll-mt-16 rounded-[14px] border border-line bg-card px-3 py-3"
      style={{ animationDelay: "200ms" }}
      aria-label="Características y beneficios"
    >
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Beneficios</p>
      <h2 className="mt-0.5 text-base font-extrabold tracking-tight">Características y beneficios</h2>
      <p className="mt-1 max-w-xl text-xs leading-5 text-muted">Sale del catálogo. Si falta un dato, no se inventa. Leerlas no cambia el precio publicado ni crea un pedido.</p>
      <div className="mt-2 max-w-3xl space-y-2">{renderHighlightPieces(pieces)}</div>
    </section>
  );
}
