import { FACTS } from "@/components/store/product-before-order-facts-data";
export function ProductBeforeOrderFacts() {
  return (
    <dl className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {FACTS.map(([label, value]) => (
        <div key={label} className="rounded-[14px] border border-line bg-card px-3 py-2"><dt className="text-sm font-bold text-ink">{label}</dt>
          <dd className="mt-0.5 text-xs leading-5 text-muted">{value}</dd></div>
      ))}
    </dl>
  );
}
