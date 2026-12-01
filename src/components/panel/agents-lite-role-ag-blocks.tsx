import Link from "next/link";
import type { AgentCenterView } from "@/server/agent-gateway";
import { AgentsLiteRoleBlock } from "@/components/panel/agents-lite-role-block-shell";

type Role = AgentCenterView["roles"][number];

export function AgentsLiteRoleAg05({ role }: { role: Role }) {
  return (
    <AgentsLiteRoleBlock role={role}>
      Responde con la ficha; si no alcanza, deriva a Pendientes. En la pregunta usa «Generar borrador» (OpenAI o plantilla)
      antes de anotar.
    </AgentsLiteRoleBlock>
  );
}

export function AgentsLiteRoleAg06({ role }: { role: Role }) {
  return (
    <AgentsLiteRoleBlock role={role}>
      Lite: «Leer pedido» y «Preparar paquete» en el detalle; listos para preparar también en Pendientes humanos. No cambia
      el estado ni envía al proveedor.
    </AgentsLiteRoleBlock>
  );
}

export function AgentsLiteRoleAg07({ role }: { role: Role }) {
  return (
    <AgentsLiteRoleBlock role={role}>
      Lite: «Borrador IA» en{" "}
      <Link href="/panel/inbox" className="font-semibold text-accent-strong">
        Inbox
      </Link>{" "}
      (política + corrida), borrador en el pedido y CRM en Clientes. No envía WhatsApp solo.
    </AgentsLiteRoleBlock>
  );
}

export function AgentsLiteRoleAg08({ role }: { role: Role }) {
  return (
    <AgentsLiteRoleBlock role={role}>
      Lite: «Generar campaña» arma hipótesis y copy. No compra anuncios ni publica.
    </AgentsLiteRoleBlock>
  );
}

export {
  AgentsLiteRoleAg09,
  AgentsLiteRoleAg10,
  AgentsLiteRoleAg11,
} from "@/components/panel/agents-lite-role-ag-blocks-tail";
