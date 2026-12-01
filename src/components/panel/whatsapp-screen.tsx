"use client";

import Link from "next/link";
import { useWhatsAppScreenActions } from "@/components/panel/use-whatsapp-screen-actions";
import { WhatsAppScreenPanels } from "@/components/panel/whatsapp-screen-panels";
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
      <WhatsAppScreenPanels wa={wa} webhookUrl={webhookUrl} />
    </div>
  );
}
