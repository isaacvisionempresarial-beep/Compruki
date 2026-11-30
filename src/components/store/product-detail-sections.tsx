import type { PublicProduct } from "@/server/catalog-store";
import { ProductAnswersBlock } from "@/components/store/product-answers-block";
import { ProductQuestion } from "@/components/store/product-question-panel";
import { type HighlightPiece, renderHighlightPieces } from "@/components/store/product-screen-shared";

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

export function ProductDescriptionSection({
  descriptionIsLong,
  descriptionParagraphs,
}: {
  descriptionIsLong: boolean;
  descriptionParagraphs: string[];
}) {
  if (!descriptionIsLong) return null;
  return (
    <section
      id="descripcion"
      className="store-rise elevate-1 mt-3 scroll-mt-16 rounded-[14px] border border-line bg-card px-3 py-3"
      style={{ animationDelay: "240ms" }}
      aria-label="Descripción"
    >
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Texto</p>
      <h2 className="mt-0.5 text-base font-extrabold tracking-tight">Descripción</h2>
      <p className="mt-1 max-w-xl text-xs leading-5 text-muted">Leerla no cambia el precio publicado ni crea un pedido.</p>
      <div className="mt-2 max-w-2xl space-y-2 text-sm leading-5 text-muted">
        {descriptionParagraphs.map((paragraph, index) => (
          <p key={`${index}-${paragraph.slice(0, 16)}`}>{paragraph}</p>
        ))}
      </div>
      <nav aria-label="Vista" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
        <a href="#detalles" title="Ir ahí no cambia el precio publicado ni crea un pedido." className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle">
          Ver antes de pedir
        </a>
      </nav>
      <p className="mt-1 text-xs leading-5 text-muted">Ir ahí no cambia el precio publicado ni crea un pedido.</p>
    </section>
  );
}

export function ProductBeforeOrderSections({ product }: { product: PublicProduct }) {
  return (
    <div className="mt-3 scroll-mt-16 space-y-3">
      <section id="detalles" className="min-w-0" aria-label="Antes de pedir">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Ficha</p>
        <h2 className="mt-0.5 text-base font-extrabold tracking-tight">Antes de pedir</h2>
        <dl className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Envío", "No incluido. Se acuerda con la dirección. Sin fecha prometida. No se cobra aquí."],
            ["Pago", "Pagas al recibir el precio publicado. Nadie cobra aquí. El pedido queda pendiente de confirmación."],
            ["Cambios", "Se acuerdan con la tienda. No se inventa una política aquí. No cambia el precio publicado ni crea un pedido."],
            ["Seguimiento", "Consulta el pedido con número y celular. Sin guía ni fecha prometida en esta ficha."],
          ].map(([label, value]) => (
            <div key={label} className="rounded-[14px] border border-line bg-card px-3 py-2">
              <dt className="text-sm font-bold text-ink">{label}</dt>
              <dd className="mt-0.5 text-xs leading-5 text-muted">{value}</dd>
            </div>
          ))}
        </dl>
        {product.answers ? <ProductAnswersBlock answers={product.answers} /> : null}
      </section>

      <div id="preguntas" className="elevate-1 max-w-xl rounded-[14px] border border-line bg-card px-3 py-3">
        <ProductQuestion product={product} />
      </div>
    </div>
  );
}

export function ProductScreenFooterNav() {
  return (
    <>
      <nav aria-label="Vista" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
        <a href="#contenido" title="Volver al inicio de esta ficha no registra pedido ni cobra." className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle">
          Volver al producto
        </a>
      </nav>
      <p className="mt-2 text-xs leading-5 text-muted">Volver al inicio de esta ficha no registra pedido ni cobra.</p>
    </>
  );
}