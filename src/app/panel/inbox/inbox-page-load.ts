import { resolveInboxPageFilter } from "@/app/panel/inbox/inbox-page-filter";
import { loadInboxPanelData } from "@/server/whatsapp-inbox-actions";

export type InboxPageSearchParams = { c?: string; phone?: string; name?: string; f?: string };

export async function loadInboxPageData(params: InboxPageSearchParams) {
  const initialFilter = resolveInboxPageFilter(params.f);
  const data = await loadInboxPanelData({
    activeId: params.c ?? null,
    phone: params.phone ?? null,
    contactName: params.name ?? null,
    filter: initialFilter,
  });
  return { initialFilter, data };
}
