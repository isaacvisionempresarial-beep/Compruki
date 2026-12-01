import { SettingsHealthSectionChecks } from "@/components/panel/settings-health-section-checks";
import type { HealthSnapshot } from "@/server/health";

export function SettingsHealthSection({ health }: { health: HealthSnapshot }) {
  return (
    <section className="elevate-1 mt-4 rounded-[14px] border border-line bg-card px-4 py-3" aria-labelledby="readiness">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Entorno</p>
      <div className="mt-0.5 flex flex-wrap items-center justify-between gap-2">
        <h2 id="readiness" className="text-sm font-semibold">
          Preparación del entorno
        </h2>
        <span
          className={`rounded-[10px] border px-2 py-1 text-[10px] font-bold tracking-[0.08em] uppercase ${
            health.ok ? "border-line text-ink" : "border-line text-coral"
          }`}
        >
          {health.ok ? "Listo" : "Incompleto"}
        </span>
      </div>
      <p className="mt-1 text-sm text-muted">
        Detalle solo en el panel. <span className="font-semibold">GET /api/health</span> público responde solo ok.
      </p>
      <SettingsHealthSectionChecks health={health} />
    </section>
  );
}