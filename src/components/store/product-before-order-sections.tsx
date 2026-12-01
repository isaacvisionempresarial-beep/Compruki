import type { PublicProduct } from "@/server/catalog-store";
import { ProductAnswersBlock } from "@/components/store/product-answers-block";
import { ProductQuestion } from "@/components/store/product-question-panel";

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
