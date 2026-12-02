import { SETTINGS_CHECK_LABELS, settingsCheckStatusClass } from "@/components/panel/settings-check-labels";

export function SettingsHealthSectionChecksItem({ item, ok }: { item: (typeof SETTINGS_CHECK_LABELS)[number]; ok: boolean }) {
  return (
    <div>
      <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">{item.label}</dt>
      <dd className={`mt-0.5 text-sm font-semibold ${settingsCheckStatusClass(item.key, ok)}`}>{ok ? "OK" : "Falta"}</dd>
      {item.hint && !ok ? <p className="mt-0.5 text-xs leading-5 text-muted">{item.hint}</p> : null}
    </div>
  );
}
