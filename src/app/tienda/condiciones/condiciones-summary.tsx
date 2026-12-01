import { ConditionsSummaryNav } from "@/app/tienda/condiciones/condiciones-summary-nav";

export function ConditionsSummary() {
  return (
    <section
      className="store-rise elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-3"
      style={{ animationDelay: "120ms" }}
      aria-labelledby="en-corto"
    >
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Resumen</p>
      <h2 id="en-corto" className="mt-0.5 text-sm font-semibold">
        En corto
      </h2>
      <ul className="mt-3 grid gap-3 sm:grid-cols-3">
        <li>
          <span className="font-semibold text-sm">Nadie cobra aquí</span>
          <span className="mt-0.5 block text-xs leading-5 text-muted">
            Pagas al recibir el precio publicado, en efectivo. Confirmar no cobra.
          </span>
        </li>
        <li>
          <span className="font-semibold text-sm">Envío aparte</span>
          <span className="mt-0.5 block text-xs leading-5 text-muted">
            Se acuerda antes de despachar. No se cobra aquí.
          </span>
        </li>
        <li>
          <span className="font-semibold text-sm">Consulta</span>
          <span className="mt-0.5 block text-xs leading-5 text-muted">
            Sigue el estado con el número del pedido y el celular de la entrega.
          </span>
        </li>
      </ul>
      <ConditionsSummaryNav />
    </section>
  );
}
