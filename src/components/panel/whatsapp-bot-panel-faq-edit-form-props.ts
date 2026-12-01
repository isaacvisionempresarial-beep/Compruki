import type { TenantFaqEntry } from "@/server/tenant-faq";

export type WhatsAppBotPanelFaqEditFormProps = {
  entry: TenantFaqEntry;
  faqAction: (payload: FormData) => void;
  savingFaq: boolean;
  onDone: () => void;
};