import Link from "next/link";
import type { AgentCenterView } from "@/server/agent-gateway";

type Role = AgentCenterView["roles"][number];

export function AgentsLiteRoles({
  ag05,
  ag06,
  ag07,
  ag08,
  ag09,
  ag10,
  ag11,
}: {
  ag05?: Role;
  ag06?: Role;
  ag07?: Role;
  ag08?: Role;
  ag09?: Role;
  ag10?: Role;
  ag11?: Role;
}) {
  if (!ag05 && !ag06 && !ag07 && !ag08 && !ag09 && !ag10 && !ag11) return null;

  return (
    <section
      className="elevate-1 mt-4 space-y-3 rounded-[14px] border border-line bg-card px-4 py-3"
      aria-labelledby="en-uso-lite"
    >
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">En uso</p>
      <h2 id="en-uso-lite" className="sr-only">
        Roles lite activos
      </h2>
      {ag05 ? (
        <div>
          <h3 className="text-sm font-bold">
            {ag05.id} · {ag05.name}
          </h3>
          <p className="mt-1 text-sm text-muted">
            Responde con la ficha; si no alcanza, deriva a Pendientes. En la pregunta usa «Generar borrador»
            (OpenAI o plantilla) antes de anotar.
          </p>
        </div>
      ) : null}
      {ag06 ? (
        <div>
          <h3 className="text-sm font-bold">
            {ag06.id} · {ag06.name}
          </h3>
          <p className="mt-1 text-sm text-muted">
            Lite: «Leer pedido» y «Preparar paquete» en el detalle; listos para preparar también en Pendientes
            humanos. No cambia el estado ni envía al proveedor.
          </p>
        </div>
      ) : null}
      {ag07 ? (
        <div>
          <h3 className="text-sm font-bold">
            {ag07.id} · {ag07.name}
          </h3>
          <p className="mt-1 text-sm text-muted">
            Lite: «Borrador IA» en{" "}
            <Link href="/panel/inbox" className="font-semibold text-accent-strong">
              Inbox
            </Link>{" "}
            (política + corrida), borrador en el pedido y CRM en Clientes. No envía WhatsApp solo.
          </p>
        </div>
      ) : null}
      {ag08 ? (
        <div>
          <h3 className="text-sm font-bold">
            {ag08.id} · {ag08.name}
          </h3>
          <p className="mt-1 text-sm text-muted">
            Lite: «Generar campaña» arma hipótesis y copy. No compra anuncios ni publica.
          </p>
        </div>
      ) : null}
      {ag09 ? (
        <div>
          <h3 className="text-sm font-bold">
            {ag09.id} · {ag09.name}
          </h3>
          <p className="mt-1 text-sm text-muted">
            Lite: «Generar resolución» propone pasos y aviso (copiar o Abrir WhatsApp a mano). No resuelve ni envía
            solo.
          </p>
        </div>
      ) : null}
      {ag10 ? (
        <div>
          <h3 className="text-sm font-bold">
            {ag10.id} · {ag10.name}
          </h3>
          <p className="mt-1 text-sm text-muted">
            Lite: «Generar guía» resume el alta y arma una nota de soporte. No abre tickets.
          </p>
        </div>
      ) : null}
      {ag11 ? (
        <div>
          <h3 className="text-sm font-bold">
            {ag11.id} · {ag11.name}
          </h3>
          <p className="mt-1 text-sm text-muted">
            Vivo en WhatsApp: FAQ, ficha, handoff a CRM y retoma 24 h. Configura FAQ y el interruptor en{" "}
            <Link href="/panel/whatsapp" className="font-semibold text-accent-strong">
              WhatsApp
            </Link>
            ; la cola está en{" "}
            <Link href="/panel/inbox?f=bot" className="font-semibold text-accent-strong">
              Inbox · Bot
            </Link>
            .
          </p>
        </div>
      ) : null}
    </section>
  );
}

export function AgentsLaterRoles({ later }: { later: Role[] }) {
  if (later.length === 0) return null;

  return (
    <>
      <p className="mt-6 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Después</p>
      <section className="mt-3" aria-labelledby="mas-adelante">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Lista</p>
        <h2 id="mas-adelante" className="mt-0.5 text-base font-bold">
          Más adelante (P1 / P2)
        </h2>
        <p className="mt-1 text-sm text-muted">Todavía no se usan.</p>
        <ul className="mt-3 space-y-2">
          {later.map((role) => (
            <li key={role.id} className="elevate-1 rounded-[14px] border border-line bg-card px-4 py-2.5">
              <p className="text-sm font-semibold">
                <span className="text-muted">{role.id} · </span>
                {role.name}
                <span className="ml-2 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
                  {role.priority}
                </span>
              </p>
              <p className="mt-0.5 text-sm text-muted">{role.job}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
