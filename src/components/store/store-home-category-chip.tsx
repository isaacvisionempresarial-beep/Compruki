import { cx } from "@/lib/cx";
type ChipProps = { label: string; count: number; selected: boolean; onSelect: () => void };
export function StoreHomeCategoryChip({ label, count, selected, onSelect }: ChipProps) {
  return (
    <button type="button" role="radio" aria-checked={selected} title="Filtrar no cambia los precios publicados ni crea un pedido."
      className={cx("min-h-8 shrink-0 rounded-[10px] px-2.5 text-sm font-semibold transition-[background-color,color,border-color]", selected ? "bg-primary text-on-dark" : "border border-line bg-canvas text-muted hover:bg-subtle hover:text-ink")}
      onClick={onSelect}>
      {label}<span className="ml-1 tabular-nums opacity-80">{count}</span>
    </button>
  );
}
