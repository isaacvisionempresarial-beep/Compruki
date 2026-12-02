import Link from "next/link";
import { btn, labelCap } from "@/components/panel/whatsapp-screen-shared";

export function WhatsAppRecentMessagesPanelHeader() {
  return (
    <div className="flex flex-wrap items-start justify-between gap-2">
      <div><p className={labelCap}>Actividad</p><h2 id="wa-recientes" className="mt-0.5 text-sm font-semibold">Últimos mensajes</h2></div>
      <Link href="/panel/inbox" className={btn}>Inbox</Link>
    </div>
  );
}
