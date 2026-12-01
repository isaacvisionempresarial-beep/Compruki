import type { MetaJson } from "@/server/whatsapp/meta-client-types";

export function formatMetaReject(error: MetaJson["error"] | undefined): string {
  const code = typeof error?.code === "number" ? error.code : null;
  const raw = (error?.error_user_msg || error?.message || "").replace(/\s+/g, " ").trim();
  const lower = raw.toLowerCase();
  const authLike =
    code === 190 ||
    code === 102 ||
    /authentication|access token|expired|invalid.*token|oauth/i.test(lower);

  if (authLike) {
    return (
      "Token de Meta inválido o vencido. En Meta Developers → App → WhatsApp → API Setup " +
      "copia un token nuevo (mejor System User permanente), pégalo en Railway como " +
      "META_WA_ACCESS_TOKEN, redeploy, y en /panel/whatsapp pulsa Verificar con Meta." +
      (code ? ` (código ${code})` : "")
    );
  }

  if (
    code === 10 ||
    /paid message account|cannot access the provided/i.test(lower)
  ) {
    return (
      "El token no tiene acceso a la cuenta de mensajería de este número (error 10). " +
      "En Meta Business → Usuarios del sistema → Asignar activos, " +
      "agrega la cuenta de WhatsApp/mensajería de tu número Business con Control total, " +
      "genera un token nuevo y actualízalo en Railway."
    );
  }

  const detail = raw.slice(0, 240);
  return detail
    ? `Meta rechazó la solicitud: ${detail}${code ? ` (${code})` : ""}`
    : "Meta rechazó la solicitud. Revisa token e IDs en Railway.";
}
