export function followupCreatedOkMessage(duePreset: string) {
  if (duePreset === "tomorrow") return "Seguimiento creado · vence mañana.";
  if (duePreset === "today") return "Seguimiento creado · vence hoy.";
  if (duePreset === "plus2") return "Seguimiento creado · vence en 2 días.";
  if (duePreset === "plus7") return "Seguimiento creado · vence en 7 días.";
  return "Seguimiento creado.";
}
