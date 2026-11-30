import type { Metadata } from "next";
import { SettingsAccountSection } from "@/components/panel/settings-account-section";
import { SettingsBackupSection } from "@/components/panel/settings-backup-section";
import { SettingsHealthSection } from "@/components/panel/settings-health-section";
import { SettingsOpsPendingSection } from "@/components/panel/settings-ops-pending-section";
import { SettingsPermissionsSection } from "@/components/panel/settings-permissions-section";
import { SettingsPushSection } from "@/components/panel/settings-push-section";
import { SettingsToolsNav } from "@/components/panel/settings-tools-nav";
import { StoreIdentityForm } from "@/components/panel/store-identity-form";
import { getHealthSnapshot } from "@/server/health";
import { hasPermission, requirePanelAccess } from "@/server/panel-auth";
import { getStoreIdentity } from "@/server/store-identity";

export const metadata: Metadata = {
  title: "Configuración",
  description: "Cuenta, tienda piloto y estado del entorno. Dropi en pausa.",
};

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const [access, health, identity] = await Promise.all([
    requirePanelAccess(),
    getHealthSnapshot(),
    getStoreIdentity(),
  ]);

  return (
    <div className="mx-auto max-w-[1600px] pb-8">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Sistema</p>
      <h1 className="mt-0.5 text-[24px] leading-7 font-extrabold tracking-tight">Configuración</h1>
      <p className="mt-1 text-sm text-muted">
        Datos de tu cuenta y de la tienda activa. Dropi está en pausa.
      </p>

      <SettingsPushSection />
      <SettingsAccountSection access={access} />
      <StoreIdentityForm identity={identity} canEdit={hasPermission(access, "store_settings")} />
      <SettingsPermissionsSection access={access} />
      <SettingsBackupSection access={access} />
      <SettingsOpsPendingSection checks={health.checks} />
      <SettingsHealthSection health={health} />
      <SettingsToolsNav />
    </div>
  );
}