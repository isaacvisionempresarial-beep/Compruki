import Link from "next/link";
import type { AgentCenterView } from "@/server/agent-gateway";
import { AgentsLiteRoleBlock } from "@/components/panel/agents-lite-role-block-shell";

type Role = AgentCenterView["roles"][number];

export function AgentsLiteRoleAg11({ role }: { role: Role }) {
  return (
    <AgentsLiteRoleBlock role={role}>
      Vivo en WhatsApp: FAQ, ficha, handoff a CRM y retoma 24 h. Configura FAQ y el interruptor en{" "}
      <Link href="/panel/whatsapp" className="font-semibold text-accent-strong">WhatsApp</Link>; la cola está en{" "}
      <Link href="/panel/inbox?f=bot" className="font-semibold text-accent-strong">Inbox · Bot</Link>.
    </AgentsLiteRoleBlock>
  );
}
