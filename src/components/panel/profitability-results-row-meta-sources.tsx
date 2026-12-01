"use client";

import { STATUS_LABEL } from "@/lib/demo-data";
import { orderFocusHref, type ProductResult } from "@/lib/store-order";
import { sourceNote } from "@/components/panel/profitability-results-copy";

export function ProfitabilityResultRowMetaSources({ row }: { row: ProductResult }) {
  if (row.sources.length === 0) return null;

  return (
    <details className="mt-3">
      <summary className="cursor-pointer">
        <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Fuentes</span>
        <span className="mt-0.5 block text-sm font-semibold text-accent-strong">Ver pedidos ({row.sources.length})</span>
      </summary>
      <ul className="mt-2 space-y-1 text-sm leading-5">
        {row.sources.map((source) => (
          <li key={source.number}>
            <a href={orderFocusHref(source.number)} className="font-semibold text-accent-strong">
              {source.number}
            </a>
            <span className="text-muted">
              {" "}
              · {STATUS_LABEL[source.status]}. {sourceNote(source)}
            </span>
          </li>
        ))}
      </ul>
    </details>
  );
}
