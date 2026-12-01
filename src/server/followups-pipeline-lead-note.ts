/** Nota CRM a partir del preview inbound (sin saludos cortos). */
export function inboundLeadNote(previewRaw?: string): string {
  const preview = (previewRaw?.trim() || "").replace(/\s+/g, " ").slice(0, 400);
  const greetingOnly = /^(hola|hols|buenas|buen[oa]s?\s+d[ií]as?|hey|hi|ok|listo|si|sí)[\s!.?]*$/i.test(
    preview,
  );
  if (!preview || preview.length < 8 || greetingOnly) {
    return "Mensaje entrante por WhatsApp";
  }
  return preview;
}

export function inboundPhoneCandidates(phone: string, waPhone: string): string[] {
  const candidates = new Set<string>();
  if (phone) candidates.add(phone);
  if (waPhone) {
    candidates.add(waPhone);
    if (waPhone.startsWith("57") && waPhone.length === 12) candidates.add(waPhone.slice(2));
    if (waPhone.length === 10 && waPhone.startsWith("3")) candidates.add(`57${waPhone}`);
  }
  return [...candidates];
}
