"use client";

import Link from "next/link";
import { STATUS_LABEL } from "@/lib/demo-data";
import { orderFocusHref, type ProductResult } from "@/lib/store-order";

export function DashboardProductRowSources({ sources }: { sources: ProductResult["sources"] }) {
  if (sources.length === 0) return null;
  return (
    <ul className="mt-2 space-y-1 text-sm leading-5">
      {sources.map((source) => (
        <li key={source.number}>
          <Link href={orderFocusHref(source.number)} className="font-semibold text-accent-strong">
            {source.number}
          </Link>
          <span className="text-muted"> · {STATUS_LABEL[source.status]}</span>
        </li>
      ))}
    </ul>
  );
}
