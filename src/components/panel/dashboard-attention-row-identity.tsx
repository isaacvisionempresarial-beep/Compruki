import { formatDay } from "@/lib/format";

export function DashboardAttentionRowIdentity({
  number,
  createdAt,
}: {
  number: string;
  createdAt: string;
}) {
  return (
    <span className="w-[4.75rem] shrink-0">
      <span className="block text-sm font-bold">{number}</span>
      <span className="block text-xs text-muted">{formatDay(createdAt.slice(0, 10))}</span>
    </span>
  ); }
