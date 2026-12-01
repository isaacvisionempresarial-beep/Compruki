import type { WhatsAppTemplateRow } from "@/server/whatsapp-actions";
import type { RecentWaMessage, WhatsAppConnectionState } from "@/server/whatsapp/connection";

type WaActionSlice = {
  connection: WhatsAppConnectionState | null;
  recent: RecentWaMessage[];
  templates: WhatsAppTemplateRow[];
  error: string | null;
  ok: string | null;
};

export function whatsappScreenDerived(
  initialConnection: WhatsAppConnectionState,
  initialRecent: RecentWaMessage[],
  initialTemplates: WhatsAppTemplateRow[],
  verifyState: WaActionSlice,
  sendState: WaActionSlice,
  tplState: WaActionSlice,
  listState: WaActionSlice,
) {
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
  return { connection, recent, templates, feedbackError, feedbackOk };
}
