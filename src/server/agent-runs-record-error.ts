export function agentRunInsertError(message: string): string {
  return message.includes("schema cache") || message.includes("does not exist")
    ? "Falta la tabla agent_runs. Ejecuta supabase/migrations/004_agents.sql."
    : message;
}
