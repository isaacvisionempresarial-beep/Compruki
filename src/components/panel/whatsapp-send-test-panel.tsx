import { card } from "@/components/panel/whatsapp-screen-shared";
import { WhatsAppSendTestPanelContent } from "@/components/panel/whatsapp-send-test-panel-content";
import type { WhatsAppSendTestPanelProps } from "@/components/panel/whatsapp-send-test-panel-props";

export function WhatsAppSendTestPanel(props: WhatsAppSendTestPanelProps) {
  return (
    <section className={card} aria-labelledby="wa-envio">
      <WhatsAppSendTestPanelContent {...props} />
    </section>
  );
}
