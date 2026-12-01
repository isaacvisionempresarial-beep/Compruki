"use server";

import {
  openConversationByPhone,
  probeInboxTables,
  type InboxPressureFilter,
} from "@/server/whatsapp-inbox";
import { PRESSURE_FILTERS } from "@/server/whatsapp-inbox-pack-types";
import { requireWhatsAppAccess } from "@/server/whatsapp-inbox-pack-core";
import {
  inboxPanelDataTableMissing,
  inboxPanelDataWithoutAccess,
} from "@/server/whatsapp-inbox-pack-load-panel-empty";
import { assembleInboxPanelData } from "@/server/whatsapp-inbox-pack-load-panel-assemble";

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

  let bootError: string | null = null;
  let preferredId = opts?.activeId ?? null;
  const phoneRaw = opts?.phone?.trim() || "";
  if (phoneRaw) {
    try {
      const opened = await openConversationByPhone(
        access.tenantId,
        phoneRaw,
        opts?.contactName?.trim() || "",
      );
      preferredId = opened.id;
    } catch (error) {
      bootError = error instanceof Error ? error.message : "No se pudo abrir el chat.";
    }
  }

  const filterRaw = (opts?.filter ?? "").trim().toLowerCase();
  const pressureFilter = PRESSURE_FILTERS.has(filterRaw)
    ? (filterRaw as InboxPressureFilter)
    : null;

  return assembleInboxPanelData({
    tenantId: access.tenantId,
    actorUserId: access.user.id,
    roleLabel: access.roleLabel,
    preferredId,
    pressureFilter,
    bootError,
  });
}
