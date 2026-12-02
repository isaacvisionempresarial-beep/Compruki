import { ProductEditor, ProductDangerZone } from "@/components/panel/catalog-screen";
import { ProductEditorPageNotices } from "@/components/panel/product-editor-page-notices";
import type { SaveProductState } from "@/server/catalog-actions";
import type { ProductEditorPageProps } from "@/components/panel/product-editor-page-props";

export function ProductEditorPageView({ product, relatedOrderCount = 0, storedLines = [], costPreview = "", canManageCommerce = false, openQuestions = [], state, formAction, pending }: ProductEditorPageProps & { state: SaveProductState; formAction: (payload: FormData) => void; pending: boolean }) {
  return (
    <div className="mx-auto max-w-[1600px] pb-8">
      <ProductEditorPageNotices product={product} canManageCommerce={canManageCommerce} openQuestions={openQuestions} message={state.message} />
      <ProductEditor key={`${product?.id ?? "new"}-${product?.updatedAt ?? ""}`} product={product} formAction={formAction} pending={pending} error={state.error} storedLines={storedLines} costPreview={costPreview} canManageCommerce={canManageCommerce} />
      {product ? <ProductDangerZone product={product} relatedOrderCount={relatedOrderCount} canManageCommerce={canManageCommerce} /> : null}
    </div>
  );
}
