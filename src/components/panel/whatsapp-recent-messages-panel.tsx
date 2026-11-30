import Link from "next/link";
import type { RecentWaMessage } from "@/server/whatsapp/connection";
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
            <li key={msg.id} className="rounded-[6px] border border-line px-2 py-1.5 text-[11px]">
              <div className="flex flex-wrap items-baseline justify-between gap-1">
                <p className="min-w-0 font-semibold">
                  {msg.direction === "inbound" ? "↓" : "↑"} {msg.phone}
                  {msg.contactName ? ` · ${msg.contactName}` : ""}
                </p>
                <div className="flex shrink-0 items-center gap-1.5">
                  <p className="text-[10px] text-muted tabular-nums">
                    {new Date(msg.createdAt).toLocaleString("es-CO")}
                  </p>
                  {msg.phone ? (
                    <Link
                      href={`/panel/inbox?phone=${encodeURIComponent(msg.phone)}&name=${encodeURIComponent(msg.contactName || "")}`}
                      className="text-[10px] font-semibold text-accent-strong hover:underline"
                    >
                      Abrir
                    </Link>
                  ) : null}
                </div>
              </div>
              <p className="mt-0.5 truncate text-muted" title={msg.body}>
                {msg.body}
              </p>
              <p className="mt-0.5 text-[10px] text-muted">
                {msg.messageType} · {msg.deliveryStatus}
                {msg.createdBy ? ` · ${msg.createdBy}` : ""}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}