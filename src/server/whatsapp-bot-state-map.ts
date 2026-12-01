const iso = (value: unknown) => (value ? String(value) : null);

export function mapBotStateRow(data: Record<string, unknown>) {
  const mode = String(data.bot_mode ?? "auto");
  return {
    id: String(data.id), phone: String(data.phone ?? ""), contactName: String(data.contact_name ?? ""),
    botMode: mode === "paused" || mode === "human" ? mode : ("auto" as const),
    botHandoffStartedAt: iso(data.bot_handoff_started_at), botEscalatedAt: iso(data.bot_escalated_at),
    humanTookOverAt: iso(data.human_took_over_at), assignedTo: String(data.assigned_to ?? ""),
  };
}
