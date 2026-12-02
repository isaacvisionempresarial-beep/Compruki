import { AgentsScreenAgentsStackParts } from "@/components/panel/agents-screen-agents-stack-parts";
import type { AgentsScreenAgentsStackProps } from "@/components/panel/agents-screen-agents-stack-types";

export type { AgentsScreenAgentsStackProps } from "@/components/panel/agents-screen-agents-stack-types";

export function AgentsScreenAgentsStack(props: AgentsScreenAgentsStackProps) {
  return (
    <>
      <p className="mt-6 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Agentes</p>
      <AgentsScreenAgentsStackParts {...props} />
    </>
  );
}
