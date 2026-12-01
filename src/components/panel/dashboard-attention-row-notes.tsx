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
}: {
  customerName: string;
  meta: string;
  queueTitle: string;
  note: string;
  driftNote: string;
  costNote: string;
  costAside: string;
  copyNote: string;
  hold: string;
}) {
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
      {driftNote ? (
        <span className="mt-0.5 block text-xs leading-5 text-warning" title={driftNote}>
          {driftNote}
        </span>
      ) : null}
      {costNote ? (
        <span className="mt-0.5 block text-xs leading-5 text-warning" title={costNote}>
          {costNote}
        </span>
      ) : null}
      {costAside ? (
        <span className="mt-0.5 block text-xs leading-5">{costAside}</span>
      ) : copyNote ? (
        <span className="mt-0.5 block text-xs leading-5">{copyNote}</span>
      ) : null}
      {hold ? (
        <span className="mt-0.5 block text-xs leading-5 text-warning" title={hold}>
          {hold}
        </span>
      ) : null}
    </span>
  );
}
