import type { TenantFaqEntry } from "@/server/tenant-faq";

export type WhatsAppBotPanelFaqListProps = {
  faq: TenantFaqEntry[];
  faqReady: boolean;
  faqAction: (payload: FormData) => void;
  savingFaq: boolean;
  deleteAction: (payload: FormData) => void;
  deleting: boolean;
  toggleAction: (payload: FormData) => void;
  toggling: boolean;
  editingId: string | null;
  setEditingId: (id: string | null) => void;
};
