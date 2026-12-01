const items: Array<[string, string, string]> = [
  ["Servidor", "mcp.dropi.co", "font-semibold"],
  ["Qué consulta", "Solo el saludo. No pide órdenes ni productos.", "text-muted"],
  ["Qué no hace", "No crea pedidos, no cambia el total guardado ni marca la tienda como conectada.", "text-muted"],
];

export function ConnectionsDropiPausePanel() {
  return (
    <section className="elevate-1 mt-5 rounded-[14px] border border-line bg-card px-3 py-3" aria-labelledby="conexion-resumen">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Estado</p>
      <h2 id="conexion-resumen" className="mt-0.5 text-sm font-semibold">Dropi en pausa</h2>
      <p className="mt-1 text-xs leading-5 text-muted">No es un fallo de Railway ni de la tienda. Retomamos la integración cuando haya autorización oficial (client_id).</p>
      <dl className="mt-3 grid gap-3 sm:grid-cols-3">
        {items.map(([term, detail, tone]) => (
          <div key={term}><dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">{term}</dt><dd className={`mt-0.5 text-sm ${tone}`}>{detail}</dd></div>
        ))}
      </dl>
    </section>
  );
}
