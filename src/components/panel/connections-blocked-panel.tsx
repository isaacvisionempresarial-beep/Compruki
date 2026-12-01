import { ConnectionsBlockedPanelBody } from "@/components/panel/connections-blocked-panel-body";

export function ConnectionsBlockedPanel() {
  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="consultas-bloqueadas">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Bloqueadas</p>
      <h2 id="consultas-bloqueadas" className="mt-0.5 text-sm font-semibold">
        Consultas bloqueadas
      </h2>
      <p className="mt-1 text-xs leading-5 text-muted">
        El servidor oficial pidió autorización y esta aplicación no la tiene.
      </p>
      <ConnectionsBlockedPanelBody />
    </section>
  );
}