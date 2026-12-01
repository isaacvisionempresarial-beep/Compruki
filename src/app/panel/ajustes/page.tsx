import type { Metadata } from "next";
import { SettingsPageSections } from "@/app/panel/ajustes/page-sections";
import { SettingsPushSection } from "@/components/panel/settings-push-section";
import { SettingsToolsNav } from "@/components/panel/settings-tools-nav";
import { getHealthSnapshot } from "@/server/health";
import { requirePanelAccess } from "@/server/panel-auth";
import { getStoreIdentity } from "@/server/store-identity";

export const metadata: Metadata = { title: "Configuración", description: "Cuenta, tienda piloto y estado del entorno. Dropi en pausa." };

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const [access, health, identity] = await Promise.all([requirePanelAccess(), getHealthSnapshot(), getStoreIdentity()]);

  return (
    <div className="mx-auto max-w-[1600px] pb-8">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Sistema</p>
      <h1 className="mt-0.5 text-[24px] leading-7 font-extrabold tracking-tight">Configuración</h1>
      <p className="mt-1 text-sm text-muted">Datos de tu cuenta y de la tienda activa. Dropi está en pausa.</p>

      <SettingsPushSection />
      <SettingsPageSections access={access} health={health} identity={identity} />
      <SettingsToolsNav />
    </div>
  );
}
