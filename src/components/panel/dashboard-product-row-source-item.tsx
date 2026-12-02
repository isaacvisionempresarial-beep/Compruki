"use client";

import Link from "next/link";
import { STATUS_LABEL } from "@/lib/demo-data";
import { orderFocusHref, type ProductResult } from "@/lib/store-order";

export function DashboardProductRowSourceItem({ source }: { source: ProductResult["sources"][number] }) {
  return (
    <li>
      <Link href={orderFocusHref(source.number)} className="font-semibold text-accent-strong">
        {source.number}
      </Link>
      <span className="text-muted"> · {STATUS_LABEL[source.status]}</span>
    </li>
  );
}
