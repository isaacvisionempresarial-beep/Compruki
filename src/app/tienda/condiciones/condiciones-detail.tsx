import { points } from "@/app/tienda/condiciones/condiciones-content";

export function ConditionsDetail() {
  return (
    <section
      className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2"
      aria-labelledby="condiciones-lista"
    >
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Detalle</p>
      <h2 id="condiciones-lista" className="mt-0.5 text-sm font-semibold">
        Lo que aceptas
      </h2>
      <dl className="mt-2 space-y-2 text-sm leading-5">
        {points.map((point) => (
          <div key={point.label} className="grid gap-0.5 sm:grid-cols-[7rem_1fr] sm:gap-3">
            <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase sm:pt-0.5">
              {point.label}
            </dt>
            <dd>{point.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
