"use client";

import type { Dispatch, SetStateAction } from "react";
import { ProductEditorPricingPublishPublished } from "@/components/panel/product-editor-pricing-publish-published";

export function ProductEditorPricingPublish({ published, setPublished, unavailable, setUnavailable, canManageCommerce }: { published: boolean; setPublished: Dispatch<SetStateAction<boolean>>; unavailable: boolean; setUnavailable: Dispatch<SetStateAction<boolean>>; canManageCommerce: boolean }) {
  return (
    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-line pt-2 text-sm">
      <ProductEditorPricingPublishPublished published={published} setPublished={setPublished} canManageCommerce={canManageCommerce} />
      <label className="inline-flex items-center gap-2"><input type="checkbox" name="unavailable" checked={unavailable} className="h-4 w-4" onChange={(event) => setUnavailable(event.target.checked)} />No disponible para pedir</label>
    </div>
  );
}
