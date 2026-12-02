import { SettingsPushSection } from "@/components/panel/settings-push-section";
export function SettingsPageIntro() {
  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Sistema</p>
      <h1 className="mt-0.5 text-[24px] leading-7 font-extrabold tracking-tight">Configuración</h1>
      <p className="mt-1 text-sm text-muted">Datos de tu cuenta y de la tienda activa. Dropi está en pausa.</p>
      <SettingsPushSection />
    </>
  );
}
