import { openConversationByPhone, type InboxPressureFilter } from "@/server/whatsapp-inbox";
import { PRESSURE_FILTERS } from "@/server/whatsapp-inbox-pack-types";

export async function resolveInboxPanelBoot(opts: {
  tenantId: string;
  activeId?: string | null;
  phone?: string | null;
  contactName?: string | null;
  filter?: string | null;
}): Promise<{ preferredId: string | null; bootError: string | null; pressureFilter: InboxPressureFilter | null }> {
  let bootError: string | null = null;
  let preferredId = opts.activeId ?? null;
  const phoneRaw = opts.phone?.trim() || "";
  if (phoneRaw) {
    try {
      const opened = await openConversationByPhone(
        opts.tenantId,
        phoneRaw,
        opts.contactName?.trim() || "",
      );
      preferredId = opened.id;
    } catch (error) {
      bootError = error instanceof Error ? error.message : "No se pudo abrir el chat.";
    }
  }
  const filterRaw = (opts.filter ?? "").trim().toLowerCase();
  const pressureFilter = PRESSURE_FILTERS.has(filterRaw)
    ? (filterRaw as InboxPressureFilter)
    : null;
  return { preferredId, bootError, pressureFilter };
}
