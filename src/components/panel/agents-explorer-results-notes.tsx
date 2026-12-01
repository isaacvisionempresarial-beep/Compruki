export function AgentsExplorerResultsBullets({ bullets }: { bullets: string[] }) {
  return (
    <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Lectura</p>
      <ul className="mt-1.5 space-y-1.5 text-sm text-muted">{bullets.map((line) => <li key={line}>{line}</li>)}</ul>
    </div>
  );
}

export function AgentsExplorerResultsEmpty() {
  return (
    <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
      <p className="mt-0.5 text-sm text-muted">No hay coincidencias en el catálogo local.</p>
    </div>
  );
}
