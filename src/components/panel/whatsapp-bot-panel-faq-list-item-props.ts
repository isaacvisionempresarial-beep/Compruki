import type { TenantFaqEntry } from "@/server/tenant-faq";
import type { WhatsAppBotPanelFaqListProps } from "@/components/panel/whatsapp-bot-panel-faq-list-props";

export type WhatsAppBotPanelFaqListItemProps = {
  entry: TenantFaqEntry;
  editing: boolean;
  faqReady: WhatsAppBotPanelFaqListProps["faqReady"];
  faqAction: WhatsAppBotPanelFaqListProps["faqAction"];
  savingFaq: WhatsAppBotPanelFaqListProps["savingFaq"];
  deleteAction: WhatsAppBotPanelFaqListProps["deleteAction"];
  deleting: WhatsAppBotPanelFaqListProps["deleting"];
  toggleAction: WhatsAppBotPanelFaqListProps["toggleAction"];
  toggling: WhatsAppBotPanelFaqListProps["toggling"];
  setEditingId: WhatsAppBotPanelFaqListProps["setEditingId"];
};