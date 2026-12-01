"use client";

import Link from "next/link";
import { WhatsAppConnectionPanel } from "@/components/panel/whatsapp-connection-panel";
import { WhatsAppRecentMessagesPanel } from "@/components/panel/whatsapp-recent-messages-panel";
import { WhatsAppSendTestPanel } from "@/components/panel/whatsapp-send-test-panel";
import { WhatsAppSetupPanel } from "@/components/panel/whatsapp-setup-panel";
import { WhatsAppTemplatesPanel } from "@/components/panel/whatsapp-templates-panel";
import { WhatsAppWebhookPanel } from "@/components/panel/whatsapp-webhook-panel";
import { useWhatsAppScreenActions } from "@/components/panel/use-whatsapp-screen-actions";
import type { WhatsAppTemplateRow } from "@/server/whatsapp-actions";
import type { RecentWaMessage, WhatsAppConnectionState } from "@/server/whatsapp/connection";

export function WhatsAppScreen({
  connection: initialConnection,
  recent: initialRecent,
  templates: initialTemplates = [],
  webhookUrl,
  roleLabel,
}: {
  connection: WhatsAppConnectionState;
  recent: RecentWaMessage[];
  templates?: WhatsAppTemplateRow[];
  webhookUrl: string;
  roleLabel: string;
}) {
  const wa = useWhatsAppScreenActions(initialConnection, initialRecent, initialTemplates);

  return (
    <div className="mx-auto max-w-[1100px] pb-8">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Operación</p>
      <h1 className="mt-0.5 text-[24px] leading-7 font-extrabold tracking-tight">WhatsApp</h1>
      <p className="mt-1 max-w-2xl text-sm leading-5 text-muted">
        Meta Cloud API · conexión del número, webhook y prueba de envío. Conversaciones en{" "}
        <Link href="/panel/inbox" className="font-semibold text-ink underline-offset-2 hover:underline">
          Inbox
        </Link>
        . Acceso: {roleLabel}.
      </p>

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
    </div>
  );
}
