"use client";

import type { SaveAgentConfigState } from "@/server/agent-config-actions";

export function AgentBudgetConfigFormFieldsStatus({ state }: { state: SaveAgentConfigState }) {
  return (
    <>
      {state.error ? (
        <p role="alert" className="mt-2 text-sm font-medium text-danger">
          {state.error}
        </p>
      ) : null}
      {state.message ? (
        <p role="status" className="mt-2 text-sm font-medium text-accent-strong">
          {state.message}
        </p>
      ) : null}
    </>
  );
}