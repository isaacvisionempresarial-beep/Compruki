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
