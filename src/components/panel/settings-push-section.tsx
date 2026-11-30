import { PanelPushEnable } from "@/components/panel/panel-push-enable";

export function SettingsPushSection() {
  return (
    <section
      id="avisos"
      className="elevate-1 mt-5 scroll-mt-24 rounded-[14px] border border-accent/40 bg-card px-4 py-3"
      aria-labelledby="avisos-push"
    >
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Dispositivo</p>
      <h2 id="avisos-push" className="mt-0.5 text-sm font-semibold">
        Avisos push
      </h2>
      <p className="mt-1 text-sm text-muted">
        Recibe WhatsApp entrante, pedidos nuevos e incidencias aunque el panel esté cerrado. Solo el equipo con sesión
        en el panel; cada persona activa su propio dispositivo.
      </p>
      <div className="mt-3">
        <PanelPushEnable />
      </div>
    </section>
  );
}