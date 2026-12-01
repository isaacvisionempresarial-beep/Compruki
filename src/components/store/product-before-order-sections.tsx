import type { PublicProduct } from "@/server/catalog-store";
import { ProductAnswersBlock } from "@/components/store/product-answers-block";
import { ProductBeforeOrderFacts } from "@/components/store/product-before-order-facts";
import { ProductQuestion } from "@/components/store/product-question-panel";
export function ProductBeforeOrderSections({ product }: { product: PublicProduct }) {
  return (
    <div className="mt-3 scroll-mt-16 space-y-3">
      <section id="detalles" className="min-w-0" aria-label="Antes de pedir">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Ficha</p><h2 className="mt-0.5 text-base font-extrabold tracking-tight">Antes de pedir</h2>
        <ProductBeforeOrderFacts />{product.answers ? <ProductAnswersBlock answers={product.answers} /> : null}
      </section>
      <div id="preguntas" className="elevate-1 max-w-xl rounded-[14px] border border-line bg-card px-3 py-3"><ProductQuestion product={product} /></div>
    </div>
  );
}
