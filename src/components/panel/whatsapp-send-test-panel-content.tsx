import { labelCap } from "@/components/panel/whatsapp-screen-shared";
import { WhatsAppSendTestForm } from "@/components/panel/whatsapp-send-test-panel-form";
import type { WhatsAppSendTestPanelProps } from "@/components/panel/whatsapp-send-test-panel-props";

export function WhatsAppSendTestPanelContent({ connection, templates, sendAction, sending, feedbackError, feedbackOk }: WhatsAppSendTestPanelProps) {
  return (
    <>
      <p className={labelCap}>Prueba</p>
      <h2 id="wa-envio" className="mt-0.5 text-sm font-semibold">Enviar mensaje</h2>
      <p className="mt-0.5 text-[11px] leading-4 text-muted">Texto solo en ventana 24 h; fuera de ella usa plantilla aprobada.</p>
      <WhatsAppSendTestForm connection={connection} templates={templates} sendAction={sendAction} sending={sending} />
      {feedbackError ? <p className="mt-1.5 text-[11px] text-danger">{feedbackError}</p> : null}{feedbackOk ? <p className="mt-1.5 text-[11px] text-success">{feedbackOk}</p> : null}
    </>);
}
