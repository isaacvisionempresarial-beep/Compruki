import { WhatsAppScreen } from "@/components/panel/whatsapp-screen";
import { requirePanelAccess } from "@/server/panel-auth";
import { loadWhatsAppBotPanelData } from "@/server/whatsapp-bot-actions";
import { loadWhatsAppPanelData } from "@/server/whatsapp-actions";
import { WhatsAppBotSection } from "@/app/panel/whatsapp/page-bot-section";
export async function WhatsAppPageBody() {
  const [access, data, bot] = await Promise.all([requirePanelAccess(), loadWhatsAppPanelData(), loadWhatsAppBotPanelData()]);
  return (
    <>
      <WhatsAppScreen connection={data.connection} recent={data.recent} templates={data.templates} webhookUrl={data.webhookUrl} roleLabel={access.roleLabel} />
      <WhatsAppBotSection bot={bot} />
    </>
  );
}
