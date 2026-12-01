import type { TenantFaqEntry } from "@/server/tenant-faq";

export type WhatsAppBotPanelFaqProps = {
  faq: TenantFaqEntry[];
  faqReady: boolean;
  faqAction: (payload: FormData) => void;
  savingFaq: boolean;
  deleteAction: (payload: FormData) => void;
  deleting: boolean;
  toggleAction: (payload: FormData) => void;
  toggling: boolean;
  seedAction: (payload: FormData) => void;
  seeding: boolean;
  editingId: string | null;
  setEditingId: (id: string | null) => void;
};