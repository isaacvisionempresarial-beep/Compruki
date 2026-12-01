"use client";

import { formatCop } from "@/lib/format";
import { productFigure } from "@/components/panel/dashboard-product-helpers";
import { DashboardProductFigure } from "@/components/panel/dashboard-product-figure";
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
        detail={
          row.confirmedUnits > 0
            ? `${row.confirmedUnits === 1 ? "1 unidad confirmada" : `${row.confirmedUnits} unidades confirmadas`}. Total guardado ${formatCop(row.confirmedAmount)}.`
            : "Sin unidades confirmadas en este período."
        }
      />
      <DashboardProductFigure
        label="Utilidad realizada"
        value={productFigure(row.realizedUnits, row.realizedMissingUnits, row.realizedMargin)}
        detail={
          row.realizedUnits > 0 && row.realizedMissingUnits === row.realizedUnits
            ? canManageOrderMoney
              ? "Sin costo, no entra en la utilidad."
              : "Sin costo, no entra en la utilidad. Lo copia el propietario."
            : row.realizedUnits > 0
              ? `${row.realizedUnits === 1 ? "1 unidad entregada y cobrada" : `${row.realizedUnits} unidades entregadas y cobradas`}`
              : "Todavía no entra en la utilidad."
        }
      />
      <DashboardProductFigure
        label="Devuelto"
        value={formatCop(row.returnedAmount)}
        detail={
          row.returnFreight > 0
            ? `Total guardado. Flete de devolución ${formatCop(row.returnFreight)} que resta de la utilidad.`
            : "Total guardado. No entra a la utilidad."
        }
      />
    </>
  );
}
