import Link from "next/link";
import type { ReactNode } from "react";
import { orderFocusHref } from "@/lib/store-order";

export function SummaryCard({
  label,
  value,
  detail,
  numbers = [],
  extra,
}: {
  label: string;
  value: string;
  detail: string;
  numbers?: string[];
  extra?: ReactNode;
}) {
  return (
    <div className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2">
      <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">{label}</dt>
      <dd className="mt-1 text-lg font-extrabold tabular-nums">{value}</dd>
      <dd className="mt-0.5 text-xs leading-5 text-muted">{detail}</dd>
      {numbers.length > 0 ? (
        <dd>
          <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
            {numbers.map((number) => (
              <li key={number}>
                <Link href={orderFocusHref(number)} className="text-sm font-semibold text-accent-strong">
                  {number}
                </Link>
              </li>
            ))}
          </ul>
        </dd>
      ) : null}
      {extra ? <dd className="mt-2">{extra}</dd> : null}
    </div>
  );
}
