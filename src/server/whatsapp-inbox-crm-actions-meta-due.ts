export function inboxFollowupDueOkMessage(duePreset: string): string {
  if (duePreset === "today") return "Vence hoy.";
  if (duePreset === "tomorrow") return "Vence mañana.";
  if (duePreset === "plus2") return "Vence en 2 días.";
  if (duePreset === "plus7") return "Vence en 7 días.";
  if (duePreset === "clear") return "Sin fecha de vencimiento.";
  return "Seguimiento actualizado.";
}