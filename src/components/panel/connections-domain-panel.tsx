import { ConnectionsDomainPanelFields } from "@/components/panel/connections-domain-panel-fields";

export function ConnectionsDomainPanel(props: { plannedDomain: string; siteUrl: string | null; oauthCallback: string; storeHome: string }) {
  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="dominio-publico">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Dominio</p>
      <h2 id="dominio-publico" className="mt-0.5 text-sm font-semibold">Dominio público previsto</h2>
      <p className="mt-1 text-xs leading-5 text-muted">Cuando Dropi pida URLs de redirección OAuth, usaremos este dominio. Comprarlo no conecta Dropi solo.</p>
      <ConnectionsDomainPanelFields {...props} />
    </section>
  );
}
