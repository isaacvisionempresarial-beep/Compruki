import { DashboardAttentionRowWarnLine } from "@/components/panel/dashboard-attention-row-warn-line";
import type { DashboardAttentionRowNotesProps } from "@/components/panel/dashboard-attention-row-notes-props";

export function DashboardAttentionRowNotes({
  customerName,
  meta,
  queueTitle,
  note,
  driftNote,
  costNote,
  costAside,
  copyNote,
  hold,
}: DashboardAttentionRowNotesProps) {
  return (
    <span className="min-w-0 flex-1">
      <span className="block truncate font-semibold">{customerName}</span>
      <span className="mt-0.5 block truncate text-xs text-muted" title={meta}>
        {meta}
      </span>
      <span className="mt-0.5 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
        {queueTitle}
      </span>
      <span className="block truncate text-sm font-semibold text-warning" title={note}>
        {note}
      </span>
      <DashboardAttentionRowWarnLine text={driftNote} />
      <DashboardAttentionRowWarnLine text={costNote} />
      {costAside ? (
        <span className="mt-0.5 block text-xs leading-5">{costAside}</span>
      ) : copyNote ? (
        <span className="mt-0.5 block text-xs leading-5">{copyNote}</span>
      ) : null}
      <DashboardAttentionRowWarnLine text={hold} />
    </span>
  );
}