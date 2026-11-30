import { cx } from "@/lib/cx";
import { formatCop, formatDay } from "@/lib/format";
import type { CatalogProduct } from "@/lib/catalog";

export function ProductEditorHistory({ product }: { product: CatalogProduct }) {
  if (product.history.length === 0) return null;

  return (
    <details className="elevate-1 rounded-[12px] border border-line bg-card px-3 py-2">
      <summary className="cursor-pointer text-[11px] font-semibold text-ink">
        Historial ({product.history.length})
      </summary>
      <ol className="mt-2">
        {[...product.history].reverse().map((entry) => {
          const entryMargin = entry.price - entry.cost - entry.shipping - entry.commissions;
          return (
            <li
              key={entry.id}
              className="grid gap-0.5 border-t border-line py-1.5 text-[12px] sm:grid-cols-[6rem_minmax(0,1fr)_auto] sm:items-center sm:gap-3"
            >
              <span className="text-muted">{formatDay(entry.changedAt.slice(0, 10))}</span>
              <span>
                <span className="font-medium">{entry.summary}</span>
                <span className="text-muted"> · {entry.actorName}</span>
              </span>
              <span className={cx("tabular-nums", entryMargin < 0 ? "text-warning" : "text-accent-strong")}>
                {formatCop(entry.price)} · {formatCop(entryMargin)}
              </span>
            </li>
          );
        })}
      </ol>
    </details>
  );
}