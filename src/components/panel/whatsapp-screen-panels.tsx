"use client";

import { WhatsAppConnectionPanel } from "@/components/panel/whatsapp-connection-panel";
import { WhatsAppRecentMessagesPanel } from "@/components/panel/whatsapp-recent-messages-panel";
import { WhatsAppSendTestPanel } from "@/components/panel/whatsapp-send-test-panel";
import { WhatsAppSetupPanel } from "@/components/panel/whatsapp-setup-panel";
import { WhatsAppTemplatesPanel } from "@/components/panel/whatsapp-templates-panel";
import { WhatsAppWebhookPanel } from "@/components/panel/whatsapp-webhook-panel";
import type { useWhatsAppScreenActions } from "@/components/panel/use-whatsapp-screen-actions";

type Wa = ReturnType<typeof useWhatsAppScreenActions>;

export function WhatsAppScreenPanels({ wa, webhookUrl }: { wa: Wa; webhookUrl: string }) {
  return (
    <>
      <WhatsAppConnectionPanel
        connection={wa.connection}
        verifyAction={wa.verifyAction}
        verifying={wa.verifying}
      />
      <WhatsAppTemplatesPanel
        connection={wa.connection}
        templates={wa.templates}
        tplAction={wa.tplAction}
        tplBusy={wa.tplBusy}
        tplState={wa.tplState}
        listAction={wa.listAction}
        listing={wa.listing}
        listState={wa.listState}
      />
      <WhatsAppWebhookPanel webhookUrl={webhookUrl} />
      <WhatsAppSendTestPanel
        connection={wa.connection}
        templates={wa.templates}
        sendAction={wa.sendAction}
        sending={wa.sending}
        feedbackError={wa.feedbackError}
        feedbackOk={wa.feedbackOk}
      />
      <WhatsAppRecentMessagesPanel recent={wa.recent} />
      <WhatsAppSetupPanel />
    </>
  );
}
