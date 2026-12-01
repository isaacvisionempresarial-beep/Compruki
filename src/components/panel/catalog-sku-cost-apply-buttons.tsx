"use client";

import { CatalogSkuCostApplyButton } from "@/components/panel/catalog-sku-cost-apply-button";

export function CatalogSkuCostApplyButtons({
  canManageCommerce,
  pending,
  dirty,
  countedLabel,
  outsideLabel,
  countedCount,
  outsideCount,
  onApply,
}: {
  canManageCommerce: boolean;
  pending: boolean;
  dirty: boolean;
  countedLabel: string;
  outsideLabel: string;
  countedCount: number;
  outsideCount: number;
  onApply: (scope: "cuentan" | "fuera") => void;
}) {
  if (!canManageCommerce) return null;
  return (
    <nav aria-label="Herramientas" className="mt-2 flex flex-wrap items-center gap-2">
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
      <CatalogSkuCostApplyButton
        title="No toca a los que siguen fuera. El precio y el total guardado no cambian."
        disabled={pending || dirty || countedCount === 0}
        pending={pending}
        label={`Usar las cifras de hoy en ${countedLabel}`}
        onClick={() => onApply("cuentan")}
      />
      <CatalogSkuCostApplyButton
        title="No los mete al margen ni a la utilidad. El precio y el total guardado no cambian."
        disabled={pending || dirty || outsideCount === 0}
        pending={pending}
        label={`Usarlas en ${outsideLabel}`}
        onClick={() => onApply("fuera")}
      />
    </nav>
  );
}
