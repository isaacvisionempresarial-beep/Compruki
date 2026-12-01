import { WhatsAppScreen } from "@/components/panel/whatsapp-screen";
import { requirePanelAccess } from "@/server/panel-auth";
import { loadWhatsAppBotPanelData } from "@/server/whatsapp-bot-actions";
import { loadWhatsAppPanelData } from "@/server/whatsapp-actions";
import { WhatsAppBotSection } from "@/app/panel/whatsapp/page-bot-section";

export const metadata = { title: "WhatsApp", description: "Conexión Meta Cloud API, webhook y envío de prueba para operadores del panel." };

export const dynamic = "force-dynamic";

export default async function WhatsAppPage() {
  const access = await requirePanelAccess();
  const [data, bot] = await Promise.all([loadWhatsAppPanelData(), loadWhatsAppBotPanelData()]);
  return (
    <>
      <WhatsAppScreen connection={data.connection} recent={data.recent} templates={data.templates}
        webhookUrl={data.webhookUrl} roleLabel={access.roleLabel} />
      <WhatsAppBotSection bot={bot} />
    </>
  );
}
