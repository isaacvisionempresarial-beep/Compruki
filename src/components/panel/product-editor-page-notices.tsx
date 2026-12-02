import { OpenProductQuestions } from "@/components/panel/open-product-questions";
import { ProductEditorPageAlerts } from "@/components/panel/product-editor-page-alerts";
import type { ProductEditorPageProps } from "@/components/panel/product-editor-page-props";

export function ProductEditorPageNotices({ product, canManageCommerce = false, openQuestions = [], message }: Pick<ProductEditorPageProps, "product" | "canManageCommerce" | "openQuestions"> & { message: string | null }) {
  return (
    <>
      <ProductEditorPageAlerts canManageCommerce={canManageCommerce} message={message} />{product ? <OpenProductQuestions items={openQuestions} canApproveCatalog={canManageCommerce} /> : null}
    </>
  );
}
