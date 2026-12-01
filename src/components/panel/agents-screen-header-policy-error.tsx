import type { AgentsScreenHeaderProps } from "@/components/panel/agents-screen-header-props";

export function AgentsScreenHeaderPolicyError({ policyError }: { policyError: NonNullable<AgentsScreenHeaderProps["policyError"]> }) {
  return (
    <p role="alert" className="mt-3 rounded-[10px] bg-danger-tint px-3 py-2 text-sm font-medium text-danger">
      {policyError.agentId ? `${policyError.agentId}: ` : null}
      {policyError.message}
    </p>
  );
}
