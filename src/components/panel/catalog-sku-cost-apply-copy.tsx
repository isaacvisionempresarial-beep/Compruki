"use client";

export function SkuCostApplyCopy({
  canManageCommerce,
  plan,
  outsideCopy,
  costPreview,
  dirty,
}: {
  canManageCommerce: boolean;
  plan: string;
  outsideCopy: string;
  costPreview: string;
  dirty: boolean;
}) {
  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Pedidos con otra cifra</p>
      <p className="mt-0.5 text-[11px] text-muted">
        {canManageCommerce
          ? "Copia el costo guardado a pedidos. No cambia el precio de cada pedido."
          : "Solo el propietario puede copiar estas cifras a los pedidos."}
      </p>
      {plan ? <p className="mt-1 text-[11px] text-warning">{plan}</p> : null}
      {outsideCopy ? <p className="mt-1 text-[11px]">{outsideCopy}</p> : null}
      {costPreview ? <p className="mt-1 text-[11px]">{costPreview}</p> : null}
      {dirty ? <p className="mt-1 text-[11px] text-warning">Guarda la ficha primero; usa lo ya guardado.</p> : null}
    </>
  );
}
