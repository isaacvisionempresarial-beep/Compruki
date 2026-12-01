/** Lee el formulario de ajustes del bot de WhatsApp. */
export function readBotSettingsForm(formData: FormData) {
  return {
    enabled: formData.getAll("enabled").map(String).includes("1"),
    handoffRetryMinutes: Number(formData.get("handoffRetryMinutes") || 15), handoffEscalateMinutes: Number(formData.get("handoffEscalateMinutes") || 45),
    dailySendCap: Number(formData.get("dailySendCap") || 200), reengageEnabled: formData.getAll("reengageEnabled").map(String).includes("1"),
    reengageHoursBeforeClose: Number(formData.get("reengageHoursBeforeClose") || 2),
  };
}
