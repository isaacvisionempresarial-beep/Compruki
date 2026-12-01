import type { ReactNode } from "react";
import { PanelShell } from "@/components/panel/panel-shell";
import { panelMetadata } from "@/app/panel/layout-metadata";
import { loadPanelNav } from "@/app/panel/layout-nav";
import { hasPermission, requirePanelAccess } from "@/server/panel-auth";

export const metadata = panelMetadata;

export default async function PanelLayout({ children }: { children: ReactNode }) {
  const access = await requirePanelAccess();
  const canWa = hasPermission(access, "whatsapp_manage");
  const { crmOverdue, navInbox } = await loadPanelNav(access.tenantId, access.user.id, canWa);
  return (
    <PanelShell
      storeName={access.tenantName} actorName={access.actorName} roleLabel={access.roleLabel} initials={access.initials}
      canManageUsers={hasPermission(access, "users_manage")} canOpenInbox={canWa}
      inboxBadge={navInbox.badge} inboxHref={navInbox.href} crmOverdue={crmOverdue}
    >
      {children}
    </PanelShell>
  );
}
