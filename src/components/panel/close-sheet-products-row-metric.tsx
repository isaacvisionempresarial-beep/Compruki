export function CloseSheetProductsRowMetric({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div>
      <dt className="font-bold tracking-[0.06em] text-muted uppercase">{label}</dt>
      <dd className="mt-0.5 font-semibold tabular-nums">{value}</dd>
      <dd className="text-muted">{note}</dd>
    </div>
  );
}
