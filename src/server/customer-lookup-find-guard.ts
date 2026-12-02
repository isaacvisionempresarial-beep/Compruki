import { LOOKUP_BURST_ERROR, LOOKUP_IP_RULE, LOOKUP_PHONE_RULE } from "@/lib/public-limits";
import { takePublicAttempt } from "@/server/public-guard";

/** Mensaje de error si los datos son inválidos o hay demasiados intentos; null si se puede buscar. */
export async function lookupBlockedMessage(number: string, phone: string, address: string): Promise<string | null> {
  const invalid = !/^P-\d{4,6}$/.test(number) ? "Escribe el número del pedido, por ejemplo P-2001." : !/^3\d{9}$/.test(phone) ? "Escribe el celular de 10 dígitos que dejaste en el pedido." : null;
  if (invalid) return (await takePublicAttempt("lookup-ip", address, LOOKUP_IP_RULE)) ? invalid : LOOKUP_BURST_ERROR;
  if (!(await takePublicAttempt("lookup-ip", address, LOOKUP_IP_RULE)) || !(await takePublicAttempt("lookup-phone", phone, LOOKUP_PHONE_RULE))) return LOOKUP_BURST_ERROR;
  return null;
}
