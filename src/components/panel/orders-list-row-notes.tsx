export function OrdersListRowNotes({
  customerName,
  city,
  department,
  notes,
  drift,
  costNote,
  copyNote,
  hold,
}: {
  customerName: string;
  city: string;
  department: string;
  notes: string[];
  drift: string;
  costNote: string;
  copyNote: string;
  hold: string;
}) {
  return (
    <span className="min-w-0">
      <span className="block font-semibold">{customerName}</span>
      <span className="mt-1 block text-xs text-muted">
        {city}
        {department ? ` · ${department}` : ""}
      </span>
      {notes.map((note) => (
        <span key={note} className="mt-2 block text-sm leading-5 text-warning">
          {note}
        </span>
      ))}
      {drift ? <span className="mt-2 block text-sm leading-5 text-warning">{drift}</span> : null}
      {costNote ? <span className="mt-2 block text-sm leading-5 text-warning">{costNote}</span> : null}
      {copyNote ? <span className="mt-1 block text-sm leading-5">{copyNote}</span> : null}
      {hold ? <span className="mt-2 block text-sm leading-5 text-warning">{hold}</span> : null}
    </span>
  );
}
