"use client";

import type { Dispatch, SetStateAction } from "react";
import { ProductEditorPricingAmountsFields } from "@/components/panel/product-editor-pricing-amounts-fields";
import { ProductEditorPricingAmountsHeader } from "@/components/panel/product-editor-pricing-amounts-header";

type Amounts = { price: string; cost: string; shipping: string; commissions: string };

export function ProductEditorPricingAmounts({ amounts, setAmounts, margin, canManageCommerce }: { amounts: Amounts; setAmounts: Dispatch<SetStateAction<Amounts>>; margin: number | null; canManageCommerce: boolean }) {
  return (
    <><ProductEditorPricingAmountsHeader margin={margin} />
      {!canManageCommerce ? <p className="mt-1 text-[11px] text-muted">Precio y publicación: solo propietario. Puedes cambiar disponibilidad.</p> : null}
      <ProductEditorPricingAmountsFields amounts={amounts} setAmounts={setAmounts} canManageCommerce={canManageCommerce} />
      {margin !== null && margin < 0 ? <p className="mt-1.5 text-[11px] text-warning">Margen negativo: revísalo antes de publicar.</p> : null}
    </>
  );
}
