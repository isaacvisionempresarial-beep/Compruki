"use client";

import { type ProductResult } from "@/lib/store-order";
import { DashboardProductRowSourceItem } from "@/components/panel/dashboard-product-row-source-item";

export function DashboardProductRowSources({ sources }: { sources: ProductResult["sources"] }) {
  if (sources.length === 0) return null;
  return (
    <ul className="mt-2 space-y-1 text-sm leading-5">
      {sources.map((source) => <DashboardProductRowSourceItem key={source.number} source={source} />)}
    </ul>
  );
}
