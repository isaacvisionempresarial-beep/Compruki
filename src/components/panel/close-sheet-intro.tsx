import {
  closeSpanPhrase,
  type CloseBasis,
  type OrderSpan,
} from "@/lib/store-order";

export function CloseSheetIntro({
  fieldId,
  period,
  basis,
  drifted,
  costDrifted,
  periodShift,
}: {
  fieldId: string;
  period: OrderSpan;
  basis: CloseBasis;
  drifted: boolean;
  costDrifted: boolean;
  periodShift: string | null;
}) {
  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Copia</p>
      <h3 id={`${fieldId}-titulo`} className="mt-0.5 text-sm font-semibold">
        Cierre · resumen para copiar
      </h3>
      <p className="mt-0.5 text-xs leading-5 text-muted">
        Resumen de {closeSpanPhrase(period, basis)}. Sirve para pegarlo en un chat o cuaderno a mano.{" "}
        <span className="font-semibold text-ink">No cobra</span>, no cambia pedidos y no crea nada en Dropi.
        {period !== "todo" && basis === "movidos"
          ? " El total guardado es el del pedido, no lo cobrado ese día."
          : ""}
      </p>
      {drifted ? (
        <p className="mt-2 text-sm leading-5 text-warning">
          Hay pedidos con otro precio en la ficha de hoy. El cierre sigue con el total guardado.
        </p>
      ) : null}
      {costDrifted ? (
        <p className="mt-2 text-sm leading-5 text-warning">
          Hay pedidos con otro costo en la ficha de hoy. El cierre sigue con el costo y el total guardados.
        </p>
      ) : null}
      {periodShift ? <p className="mt-2 text-sm leading-5 text-muted">{periodShift}</p> : null}
    </>
  );
}
