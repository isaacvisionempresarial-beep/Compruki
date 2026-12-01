import type { AgentCenterView } from "@/server/agent-gateway";
import {
  AgentsLiteRoleAg05,
  AgentsLiteRoleAg06,
  AgentsLiteRoleAg07,
  AgentsLiteRoleAg08,
  AgentsLiteRoleAg09,
  AgentsLiteRoleAg10,
  AgentsLiteRoleAg11,
} from "@/components/panel/agents-lite-role-block";

type Role = AgentCenterView["roles"][number];

export { AgentsLaterRoles } from "@/components/panel/agents-later-roles";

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
      {ag05 ? <AgentsLiteRoleAg05 role={ag05} /> : null}
      {ag06 ? <AgentsLiteRoleAg06 role={ag06} /> : null}
      {ag07 ? <AgentsLiteRoleAg07 role={ag07} /> : null}
      {ag08 ? <AgentsLiteRoleAg08 role={ag08} /> : null}
      {ag09 ? <AgentsLiteRoleAg09 role={ag09} /> : null}
      {ag10 ? <AgentsLiteRoleAg10 role={ag10} /> : null}
      {ag11 ? <AgentsLiteRoleAg11 role={ag11} /> : null}
    </section>
  );
}