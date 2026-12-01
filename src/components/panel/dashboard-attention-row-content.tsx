import { DashboardAttentionRowAside } from "@/components/panel/dashboard-attention-row-aside";
import { DashboardAttentionRowIdentity } from "@/components/panel/dashboard-attention-row-identity";
import { DashboardAttentionRowNotes } from "@/components/panel/dashboard-attention-row-notes";
import type { dashboardAttentionRowMeta } from "@/components/panel/dashboard-attention-row-derived";
import type { DashboardAttentionRowProps } from "@/components/panel/dashboard-attention-row-props";

export function DashboardAttentionRowContent({ row, derived }: { row: DashboardAttentionRowProps["row"]; derived: ReturnType<typeof dashboardAttentionRowMeta> }) {
  const { order, meta, driftNote, costNote, copyNote, costAside, hold } = derived;
  return (
    <>
      <DashboardAttentionRowIdentity number={order.number} createdAt={order.createdAt} />
      <DashboardAttentionRowNotes customerName={order.customerName} meta={meta} queueTitle={row.queueTitle} note={row.note} driftNote={driftNote} costNote={costNote} costAside={costAside} copyNote={copyNote} hold={hold} />
      <DashboardAttentionRowAside order={order} cta={row.cta} />
    </>
  );
}
