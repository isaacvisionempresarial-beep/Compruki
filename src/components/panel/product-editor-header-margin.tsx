import { cx } from "@/lib/cx";
import { formatCop } from "@/lib/format";

export function ProductEditorHeaderMargin({ margin }: { margin: number | null }) {
  if (margin === null) return null;
  return (
    <>
      {" · "}
      <span className={cx("font-semibold tabular-nums", margin < 0 ? "text-warning" : "text-accent-strong")}>
        margen {formatCop(margin)}
      </span>
    </>
  );
}
