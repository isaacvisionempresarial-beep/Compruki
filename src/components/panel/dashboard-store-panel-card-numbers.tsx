"use client";

import Link from "next/link";
import { orderFocusHref } from "@/lib/store-order";

export function DashboardStorePanelCardNumbers({ numbers }: { numbers: string[] }) {
  if (numbers.length === 0) return null;
  return (
    <ul className="mt-1 flex flex-wrap gap-x-2.5 gap-y-0.5 text-sm leading-5">
      {numbers.map((number) => (
        <li key={number}><Link href={orderFocusHref(number)} className="font-semibold text-accent-strong">{number}</Link></li>
      ))}
    </ul>
  );
}
