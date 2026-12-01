import { QuickRepliesPanel } from "@/components/panel/quick-replies-panel";
import { WhatsAppBotPanel } from "@/components/panel/whatsapp-bot-panel";
import type { loadWhatsAppBotPanelData } from "@/server/whatsapp-bot-actions";

export function WhatsAppBotSection({ bot }: { bot: Awaited<ReturnType<typeof loadWhatsAppBotPanelData>> }) {
  if (!bot.canManage || !bot.settings) return null;
  return (
    <div className="mx-auto max-w-[1600px] space-y-0 px-0 pb-6">
      <WhatsAppBotPanel settings={bot.settings} faq={bot.faq} faqReady={bot.faqReady} seedNote={bot.seedNote} />
      <QuickRepliesPanel replies={bot.quickReplies} ready={bot.quickReady} />
    </div>
  );
}
