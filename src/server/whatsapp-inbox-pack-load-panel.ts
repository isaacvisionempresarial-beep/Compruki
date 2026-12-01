"use server";

import { probeInboxTables } from "@/server/whatsapp-inbox";
import { requireWhatsAppAccess } from "@/server/whatsapp-inbox-pack-core";
import {
  inboxPanelDataTableMissing,
  inboxPanelDataWithoutAccess,
} from "@/server/whatsapp-inbox-pack-load-panel-empty";
import { assembleInboxPanelData } from "@/server/whatsapp-inbox-pack-load-panel-assemble";
import { resolveInboxPanelBoot } from "@/server/whatsapp-inbox-pack-load-panel-boot";

export async function loadInboxPanelData(opts?: {
  activeId?: string | null;
  phone?: string | null;
  contactName?: string | null;
  filter?: string | null;
}) {
  const access = await requireWhatsAppAccess();
  if (!access) return inboxPanelDataWithoutAccess();
  const tableReady = await probeInboxTables();
  if (!tableReady) {
    return inboxPanelDataTableMissing({
      actorUserId: access.user.id,
      roleLabel: access.roleLabel,
    });
  }

  const boot = await resolveInboxPanelBoot({
    tenantId: access.tenantId,
    activeId: opts?.activeId,
    phone: opts?.phone,
    contactName: opts?.contactName,
    filter: opts?.filter,
  });

  return assembleInboxPanelData({
    tenantId: access.tenantId,
    actorUserId: access.user.id,
    roleLabel: access.roleLabel,
    preferredId: boot.preferredId,
    pressureFilter: boot.pressureFilter,
    bootError: boot.bootError,
  });
}
