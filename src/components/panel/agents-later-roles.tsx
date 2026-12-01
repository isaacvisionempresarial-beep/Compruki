import type { AgentCenterView } from "@/server/agent-gateway";

type Role = AgentCenterView["roles"][number];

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