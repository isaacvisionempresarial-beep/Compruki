import type { TenantFaqEntry } from "@/server/tenant-faq";

export type WhatsAppBotPanelFaqRowProps = {
  entry: TenantFaqEntry;
  faqReady: boolean;
  deleteAction: (payload: FormData) => void;
  deleting: boolean;
  toggleAction: (payload: FormData) => void;
  toggling: boolean;
  onEdit: () => void;
};