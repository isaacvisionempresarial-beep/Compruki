"use client";

import { whatsappScreenDerived } from "@/components/panel/whatsapp-screen-derived";
import { useWhatsAppScreenActionStates } from "@/components/panel/use-whatsapp-screen-action-states";
import type { WhatsAppTemplateRow } from "@/server/whatsapp-actions";
import type { RecentWaMessage, WhatsAppConnectionState } from "@/server/whatsapp/connection";

export function useWhatsAppScreenActions(
  initialConnection: WhatsAppConnectionState,
  initialRecent: RecentWaMessage[],
  initialTemplates: WhatsAppTemplateRow[],
) {
  const states = useWhatsAppScreenActionStates();
  const derived = whatsappScreenDerived(
    initialConnection,
    initialRecent,
    initialTemplates,
    states.verifyState,
    states.sendState,
    states.tplState,
    states.listState,
  );

  return {
    ...derived,
    verifyAction: states.verifyAction,
    verifying: states.verifying,
    sendAction: states.sendAction,
    sending: states.sending,
    tplAction: states.tplAction,
    tplBusy: states.tplBusy,
    tplState: states.tplState,
    listAction: states.listAction,
    listing: states.listing,
    listState: states.listState,
  };
}