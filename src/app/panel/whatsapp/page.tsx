import type { Metadata } from "next";
import { QuickRepliesPanel } from "@/components/panel/quick-replies-panel";
import { WhatsAppBotPanel } from "@/components/panel/whatsapp-bot-panel";
import { WhatsAppScreen } from "@/components/panel/whatsapp-screen";
import { requirePanelAccess } from "@/server/panel-auth";
import { loadWhatsAppBotPanelData } from "@/server/whatsapp-bot-actions";
import { loadWhatsAppPanelData } from "@/server/whatsapp-actions";

export const metadata: Metadata = {
  title: "WhatsApp",
  description: "Conexión Meta Cloud API, webhook y envío de prueba para operadores del panel.",
};

export const dynamic = "force-dynamic";

export default async function WhatsAppPage() {
  const access = await requirePanelAccess();
  const [data, bot] = await Promise.all([loadWhatsAppPanelData(), loadWhatsAppBotPanelData()]);
  return (
    <>
      <WhatsAppScreen
        connection={data.connection}
        recent={data.recent}
        templates={data.templates}
        webhookUrl={data.webhookUrl}
        roleLabel={access.roleLabel}
      />
      {bot.canManage && bot.settings ? (
        <div className="mx-auto max-w-[1600px] space-y-0 px-0 pb-6">
          <WhatsAppBotPanel
            settings={bot.settings}
            faq={bot.faq}
            faqReady={bot.faqReady}
            seedNote={bot.seedNote}
          />
          <QuickRepliesPanel replies={bot.quickReplies} ready={bot.quickReady} />
        </div>
      ) : null}
    </>
  );
}
