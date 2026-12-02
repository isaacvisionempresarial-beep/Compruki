import type { ReactNode } from "react";
import { SummaryCardNumbers } from "@/components/panel/orders-screen-summary-card-numbers";

export function SummaryCard({ label, value, detail, numbers = [], extra }: { label: string; value: string; detail: string; numbers?: string[]; extra?: ReactNode }) {
  return (
    <div className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2">
      <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">{label}</dt>
      <dd className="mt-1 text-lg font-extrabold tabular-nums">{value}</dd>
      <dd className="mt-0.5 text-xs leading-5 text-muted">{detail}</dd>
      <SummaryCardNumbers numbers={numbers} />
      {extra ? <dd className="mt-2">{extra}</dd> : null}
    </div>
  );
}
