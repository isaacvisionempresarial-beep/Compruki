import Link from "next/link";
import type { RecentWaMessage } from "@/server/whatsapp/connection";
import { WhatsAppRecentMessagesPanelRow } from "@/components/panel/whatsapp-recent-messages-panel-row";
import { btn, card, labelCap } from "@/components/panel/whatsapp-screen-shared";

export function WhatsAppRecentMessagesPanel({ recent }: { recent: RecentWaMessage[] }) {
  return (
    <section className={card} aria-labelledby="wa-recientes">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className={labelCap}>Actividad</p>
          <h2 id="wa-recientes" className="mt-0.5 text-sm font-semibold">
            Últimos mensajes
          </h2>
        </div>
        <Link href="/panel/inbox" className={btn}>
          Inbox
        </Link>
      </div>
      {recent.length === 0 ? (
        <p className="mt-1 text-[11px] text-muted">Aún no hay mensajes.</p>
      ) : (
        <ul className="mt-1.5 max-h-52 space-y-1 overflow-y-auto">
          {recent.map((msg) => (
            <WhatsAppRecentMessagesPanelRow key={msg.id} msg={msg} />
          ))}
        </ul>
      )}
    </section>
  );
}