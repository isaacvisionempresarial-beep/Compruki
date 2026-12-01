import type { ReactNode } from "react";
import { PanelShell } from "@/components/panel/panel-shell";
import { panelMetadata } from "@/app/panel/layout-metadata";
import { getOpsSnapshot, pickNavInboxAttention } from "@/server/ops-snapshot";
import { hasPermission, requirePanelAccess } from "@/server/panel-auth";

export const metadata = panelMetadata;

export default async function PanelLayout({ children }: { children: ReactNode }) {
  const access = await requirePanelAccess();
  const canWa = hasPermission(access, "whatsapp_manage");
  const ops = await getOpsSnapshot(access.tenantId, access.user.id).catch(() => null);
  const crmOverdue = ops?.overdueFollowups ?? 0;
  const navInbox = pickNavInboxAttention(
    {
      unread: canWa ? ops?.unread ?? 0 : 0,
      awaitingReply: canWa ? ops?.awaitingReply ?? 0 : 0,
      overdueFollowups: crmOverdue,
    },
    canWa,
  );
  return (
    <PanelShell
      storeName={access.tenantName}
      actorName={access.actorName}
      roleLabel={access.roleLabel}
      initials={access.initials}
      canManageUsers={hasPermission(access, "users_manage")}
      canOpenInbox={canWa}
      inboxBadge={navInbox.badge}
      inboxHref={navInbox.href}
      crmOverdue={crmOverdue}
    >
      {children}
    </PanelShell>
  );
}
