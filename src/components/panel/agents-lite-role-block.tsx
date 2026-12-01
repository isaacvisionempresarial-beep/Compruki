import Link from "next/link";
import type { ReactNode } from "react";
import type { AgentCenterView } from "@/server/agent-gateway";

type Role = AgentCenterView["roles"][number];

export function AgentsLiteRoleBlock({
  role,
  children,
}: {
  role: Role;
  children: ReactNode;
}) {
  return (
    <div>
      <h3 className="text-sm font-bold">
        {role.id} · {role.name}
      </h3>
      <p className="mt-1 text-sm text-muted">{children}</p>
    </div>
  );
}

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

export function AgentsLiteRoleAg09({ role }: { role: Role }) {
  return (
    <AgentsLiteRoleBlock role={role}>
      Lite: «Generar resolución» propone pasos y aviso (copiar o Abrir WhatsApp a mano). No resuelve ni envía solo.
    </AgentsLiteRoleBlock>
  );
}

export function AgentsLiteRoleAg10({ role }: { role: Role }) {
  return (
    <AgentsLiteRoleBlock role={role}>
      Lite: «Generar guía» resume el alta y arma una nota de soporte. No abre tickets.
    </AgentsLiteRoleBlock>
  );
}

export function AgentsLiteRoleAg11({ role }: { role: Role }) {
  return (
    <AgentsLiteRoleBlock role={role}>
      Vivo en WhatsApp: FAQ, ficha, handoff a CRM y retoma 24 h. Configura FAQ y el interruptor en{" "}
      <Link href="/panel/whatsapp" className="font-semibold text-accent-strong">
        WhatsApp
      </Link>
      ; la cola está en{" "}
      <Link href="/panel/inbox?f=bot" className="font-semibold text-accent-strong">
        Inbox · Bot
      </Link>
      .
    </AgentsLiteRoleBlock>
  );
}