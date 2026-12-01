import { normalizeWaPhone } from "@/server/whatsapp/connection";

export function readWhatsAppTestSendForm(formData: FormData) {
  return {
    phone: normalizeWaPhone(String(formData.get("phone") || "")),
    mode: String(formData.get("mode") || "text"),
    body: String(formData.get("body") || "").trim(),
    templateName: String(formData.get("templateName") || "").trim(),
    language: String(formData.get("language") || "es").trim() || "es",
    templateValues: String(formData.get("templateValues") || "")
      .split("|")
      .map((part) => part.trim())
      .filter(Boolean),
  };
}
