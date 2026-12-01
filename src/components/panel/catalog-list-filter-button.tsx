import { cx } from "@/lib/cx";

export function CatalogListFilterButton({
  label,
  count,
  selected,
  onSelect,
}: {
  label: string;
  count: number;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      className={cx(
        "min-h-8 rounded-[8px] px-2.5 text-[12px] font-semibold",
        selected ? "bg-primary text-on-dark" : "border border-line bg-canvas text-muted",
      )}
      onClick={onSelect}
    >
      {label}
      <span className="ml-1 tabular-nums">{count}</span>
    </button>
  );
}
