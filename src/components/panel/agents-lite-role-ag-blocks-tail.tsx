import type { AgentCenterView } from "@/server/agent-gateway";
import { AgentsLiteRoleBlock } from "@/components/panel/agents-lite-role-block-shell";

export { AgentsLiteRoleAg11 } from "@/components/panel/agents-lite-role-ag-blocks-tail-ag11";

type Role = AgentCenterView["roles"][number];

export function AgentsLiteRoleAg09({ role }: { role: Role }) {
  return (<AgentsLiteRoleBlock role={role}>Lite: «Generar resolución» propone pasos y aviso (copiar o Abrir WhatsApp a mano). No resuelve ni envía solo.</AgentsLiteRoleBlock>);
}

export function AgentsLiteRoleAg10({ role }: { role: Role }) { return (<AgentsLiteRoleBlock role={role}>Lite: «Generar guía» resume el alta y arma una nota de soporte. No abre tickets.</AgentsLiteRoleBlock>); }
