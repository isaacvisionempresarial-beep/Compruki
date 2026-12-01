import { cx } from "@/lib/cx";

export function StatusFilter({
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
        "min-h-9 rounded-[10px] px-2.5 text-sm font-semibold",
        selected ? "bg-primary text-on-dark" : "border border-line bg-card text-muted",
      )}
      onClick={onSelect}
    >
      {label}
      <span className="ml-1 tabular-nums">{count}</span>
    </button>
  );
}
