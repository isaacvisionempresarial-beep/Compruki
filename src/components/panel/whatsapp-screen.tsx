"use client";

import Link from "next/link";
import { useActionState } from "react";
import { WhatsAppConnectionPanel } from "@/components/panel/whatsapp-connection-panel";
import { WhatsAppRecentMessagesPanel } from "@/components/panel/whatsapp-recent-messages-panel";
import { verifyInitial } from "@/components/panel/whatsapp-screen-shared";
import { WhatsAppSendTestPanel } from "@/components/panel/whatsapp-send-test-panel";
import { WhatsAppSetupPanel } from "@/components/panel/whatsapp-setup-panel";
import { WhatsAppTemplatesPanel } from "@/components/panel/whatsapp-templates-panel";
import { WhatsAppWebhookPanel } from "@/components/panel/whatsapp-webhook-panel";
import {
  refreshWhatsAppTemplatesAction,
  sendWhatsAppTestAction,
  submitWhatsAppTemplateAction,
  verifyWhatsAppConnectionAction,
  type WhatsAppTemplateRow,
} from "@/server/whatsapp-actions";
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
  const [verifyState, verifyAction, verifying] = useActionState(
    verifyWhatsAppConnectionAction,
    verifyInitial,
  );
  const [sendState, sendAction, sending] = useActionState(sendWhatsAppTestAction, verifyInitial);
  const [tplState, tplAction, tplBusy] = useActionState(submitWhatsAppTemplateAction, verifyInitial);
  const [listState, listAction, listing] = useActionState(
    refreshWhatsAppTemplatesAction,
    verifyInitial,
  );

  const connection =
    tplState.connection ??
    listState.connection ??
    sendState.connection ??
    verifyState.connection ??
    initialConnection;
  const recent = sendState.recent.length
    ? sendState.recent
    : verifyState.recent.length
      ? verifyState.recent
      : initialRecent;
  const templates =
    tplState.templates.length || listState.templates.length || verifyState.templates.length
      ? tplState.templates.length
        ? tplState.templates
        : listState.templates.length
          ? listState.templates
          : verifyState.templates
      : initialTemplates;
  const feedbackError = tplState.error || listState.error || sendState.error || verifyState.error;
  const feedbackOk = tplState.ok || listState.ok || sendState.ok || verifyState.ok;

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
        connection={connection}
        verifyAction={verifyAction}
        verifying={verifying}
      />

      <WhatsAppTemplatesPanel
        connection={connection}
        templates={templates}
        tplAction={tplAction}
        tplBusy={tplBusy}
        tplState={tplState}
        listAction={listAction}
        listing={listing}
        listState={listState}
      />

      <WhatsAppWebhookPanel webhookUrl={webhookUrl} />

      <WhatsAppSendTestPanel
        connection={connection}
        templates={templates}
        sendAction={sendAction}
        sending={sending}
        feedbackError={feedbackError}
        feedbackOk={feedbackOk}
      />

      <WhatsAppRecentMessagesPanel recent={recent} />

      <WhatsAppSetupPanel />
    </div>
  );
}