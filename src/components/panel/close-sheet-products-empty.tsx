import type { OrderSpan } from "@/lib/store-order";

export function CloseSheetProductsEmpty({ period }: { period: OrderSpan }) {
  return (
    <p className="mt-2 text-sm text-muted">
      {period === "todo"
        ? "No hay pedidos confirmados ni devueltos."
        : "En este período no hay pedidos confirmados ni devueltos."}
    </p>
  ); }
