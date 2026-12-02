import { summaryPoints } from "@/app/tienda/condiciones/condiciones-summary-points";
export function ConditionsSummaryList() {
  return (
    <ul className="mt-3 grid gap-3 sm:grid-cols-3">
      {summaryPoints.map((point) => (
        <li key={point.title}>
          <span className="font-semibold text-sm">{point.title}</span>
          <span className="mt-0.5 block text-xs leading-5 text-muted">{point.text}</span>
        </li>
      ))}
    </ul>
  );
}
