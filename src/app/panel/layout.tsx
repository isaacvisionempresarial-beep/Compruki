import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PanelShell } from "@/components/panel/panel-shell";
import { getOpsSnapshot, pickNavInboxAttention } from "@/server/ops-snapshot";
import { hasPermission, requirePanelAccess } from "@/server/panel-auth";

const panelDescription =
  "Panel de COMPRUKÍ. Catálogo, pedidos, sincronización y margen.";

export const metadata: Metadata = {
  title: {
    default: "Panel",
    template: "%s · COMPRUKI",
  },
  description: panelDescription,
  robots: { index: false, follow: false, nocache: true },
  openGraph: {
    title: "Panel · COMPRUKI",
    description: panelDescription,
    url: "/panel",
  },
  twitter: {
    card: "summary",
    title: "Panel · COMPRUKI",
    description: panelDescription,
  },
};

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
