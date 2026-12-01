import Link from "next/link";
import { StatusChip } from "@/components/panel/agents-screen-shared";
import type { AgentCenterView } from "@/server/agent-gateway";

export function AgentsScreenHeaderStatus({ status }: { status: AgentCenterView["status"] }) {
  return (
    <div className="elevate-1 mt-4 flex flex-wrap items-center gap-2 rounded-[14px] border border-line bg-card px-3 py-3">
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Estado</span>
      <StatusChip label="OpenAI" ok={status.openaiConnected} />
      <StatusChip label="Dropi" ok={status.dropiConnected} />
      <StatusChip label="Checkout independiente" ok={status.checkoutIndependent} positive />
      <Link
        href="/panel/whatsapp"
        className="inline-flex h-7 items-center rounded-[8px] border border-line bg-canvas px-2 text-[11px] font-semibold text-ink hover:bg-subtle"
      >
        Bot WhatsApp (AG-11)
      </Link>
      <Link
        href="/panel/inbox"
        className="inline-flex h-7 items-center rounded-[8px] border border-line bg-canvas px-2 text-[11px] font-semibold text-ink hover:bg-subtle"
      >
        Inbox
      </Link>
    </div>
  );
}