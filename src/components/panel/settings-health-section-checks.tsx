import { SETTINGS_CHECK_LABELS, settingsCheckStatusClass } from "@/components/panel/settings-check-labels";
import { SettingsHealthSectionChecksIntegrations } from "@/components/panel/settings-health-section-checks-integrations";
import type { HealthSnapshot } from "@/server/health";

export function SettingsHealthSectionChecks({ health }: { health: HealthSnapshot }) {
  return (
    <dl className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {SETTINGS_CHECK_LABELS.map((item) => (
        <div key={item.key}>
          <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">{item.label}</dt>
          <dd className={`mt-0.5 text-sm font-semibold ${settingsCheckStatusClass(item.key, Boolean(health.checks[item.key]))}`}>{health.checks[item.key] ? "OK" : "Falta"}</dd>
          {item.hint && !health.checks[item.key] ? <p className="mt-0.5 text-xs leading-5 text-muted">{item.hint}</p> : null}
        </div>
      ))}
      <SettingsHealthSectionChecksIntegrations health={health} />
    </dl>
  );
}
