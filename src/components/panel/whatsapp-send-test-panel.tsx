import type { WhatsAppTemplateRow } from "@/server/whatsapp-actions";
import type { WhatsAppConnectionState } from "@/server/whatsapp/connection";
import { card, labelCap } from "@/components/panel/whatsapp-screen-shared";
import { WhatsAppSendTestForm } from "@/components/panel/whatsapp-send-test-panel-form";

export function WhatsAppSendTestPanel({
  connection,
  templates,
  sendAction,
  sending,
  feedbackError,
  feedbackOk,
}: {
  connection: WhatsAppConnectionState;
  templates: WhatsAppTemplateRow[];
  sendAction: (payload: FormData) => void;
  sending: boolean;
  feedbackError: string | null;
  feedbackOk: string | null;
}) {
  return (
    <section className={card} aria-labelledby="wa-envio">
      <p className={labelCap}>Prueba</p>
      <h2 id="wa-envio" className="mt-0.5 text-sm font-semibold">
        Enviar mensaje
      </h2>
      <p className="mt-0.5 text-[11px] leading-4 text-muted">
        Texto solo en ventana 24 h; fuera de ella usa plantilla aprobada.
      </p>

      <WhatsAppSendTestForm
        connection={connection}
        templates={templates}
        sendAction={sendAction}
        sending={sending}
      />

      {feedbackError ? <p className="mt-1.5 text-[11px] text-danger">{feedbackError}</p> : null}
      {feedbackOk ? <p className="mt-1.5 text-[11px] text-success">{feedbackOk}</p> : null}
    </section>
  );
}
