import { ConditionsDetailList } from "@/app/tienda/condiciones/condiciones-detail-list";
export function ConditionsDetail() {
  return (
    <section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="condiciones-lista">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Detalle</p>
      <h2 id="condiciones-lista" className="mt-0.5 text-sm font-semibold">Lo que aceptas</h2>
      <ConditionsDetailList />
    </section>
  );
}
