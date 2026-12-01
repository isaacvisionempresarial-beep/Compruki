"use client";

import { useActionState } from "react";
import { verifyInitial } from "@/components/panel/whatsapp-screen-shared";
import { whatsappScreenDerived } from "@/components/panel/whatsapp-screen-derived";
import {
  refreshWhatsAppTemplatesAction,
  sendWhatsAppTestAction,
  submitWhatsAppTemplateAction,
  verifyWhatsAppConnectionAction,
  type WhatsAppTemplateRow,
} from "@/server/whatsapp-actions";
import type { RecentWaMessage, WhatsAppConnectionState } from "@/server/whatsapp/connection";

export function useWhatsAppScreenActions(
  initialConnection: WhatsAppConnectionState,
  initialRecent: RecentWaMessage[],
  initialTemplates: WhatsAppTemplateRow[],
) {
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

  const derived = whatsappScreenDerived(
    initialConnection,
    initialRecent,
    initialTemplates,
    verifyState,
    sendState,
    tplState,
    listState,
  );

  return {
    ...derived,
    verifyAction,
    verifying,
    sendAction,
    sending,
    tplAction,
    tplBusy,
    tplState,
    listAction,
    listing,
    listState,
  };
}
