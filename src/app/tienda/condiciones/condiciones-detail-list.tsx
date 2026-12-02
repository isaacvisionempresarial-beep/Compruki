import { points } from "@/app/tienda/condiciones/condiciones-content";
export function ConditionsDetailList() {
  return (
    <dl className="mt-2 space-y-2 text-sm leading-5">
      {points.map((point) => (
        <div key={point.label} className="grid gap-0.5 sm:grid-cols-[7rem_1fr] sm:gap-3">
          <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase sm:pt-0.5">{point.label}</dt>
          <dd>{point.text}</dd>
        </div>
      ))}
    </dl>
  );
}
