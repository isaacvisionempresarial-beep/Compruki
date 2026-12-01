"use client";

import { formatCop } from "@/lib/format";
import { productFigure } from "@/components/panel/dashboard-product-helpers";
import { DashboardProductFigure } from "@/components/panel/dashboard-product-figure";
import {
  confirmedDetail,
  realizedDetail,
  returnedDetail,
} from "@/components/panel/dashboard-product-row-figures-copy";
import type { ProductResult } from "@/lib/store-order";

export function DashboardProductRowFigures({
  row,
  canManageOrderMoney,
}: {
  row: ProductResult;
  canManageOrderMoney: boolean;
}) {
  return (
    <>
      <DashboardProductFigure
        label="Margen estimado"
        value={productFigure(row.confirmedUnits, row.estimatedMissingUnits, row.estimatedMargin)}
        detail={confirmedDetail(row)}
      />
      <DashboardProductFigure
        label="Utilidad realizada"
        value={productFigure(row.realizedUnits, row.realizedMissingUnits, row.realizedMargin)}
        detail={realizedDetail(row, canManageOrderMoney)}
      />
      <DashboardProductFigure
        label="Devuelto"
        value={formatCop(row.returnedAmount)}
        detail={returnedDetail(row)}
      />
    </>
  );
}
