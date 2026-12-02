import type { RecentWaMessage } from "@/server/whatsapp/connection";
import { WhatsAppRecentMessagesPanelHeader } from "@/components/panel/whatsapp-recent-messages-panel-header";
import { WhatsAppRecentMessagesPanelRow } from "@/components/panel/whatsapp-recent-messages-panel-row";
import { card } from "@/components/panel/whatsapp-screen-shared";

export function WhatsAppRecentMessagesPanel({ recent }: { recent: RecentWaMessage[] }) {
  return (
    <section className={card} aria-labelledby="wa-recientes">
      <WhatsAppRecentMessagesPanelHeader />
      {recent.length === 0 ? <p className="mt-1 text-[11px] text-muted">Aún no hay mensajes.</p>
        : <ul className="mt-1.5 max-h-52 space-y-1 overflow-y-auto">{recent.map((msg) => <WhatsAppRecentMessagesPanelRow key={msg.id} msg={msg} />)}</ul>}
    </section>
  );
}
