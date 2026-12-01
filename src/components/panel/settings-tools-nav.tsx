import { SettingsToolsNavLinks } from "@/components/panel/settings-tools-nav-links";

export function SettingsToolsNav() {
  return (
    <nav aria-label="Herramientas" className="mt-4 flex flex-wrap items-center gap-2">
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
      <SettingsToolsNavLinks />
    </nav>
  );
}