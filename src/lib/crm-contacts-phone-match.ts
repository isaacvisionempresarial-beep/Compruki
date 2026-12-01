/** Normaliza teléfono para agrupar contactos de pedidos. */
export function normalizeCrmPhone(phone: string) {
  return phone.replace(/\D/g, "").slice(-10);
}

/**
 * Meta guarda el wa_id con 57 y los pedidos suelen ir en 10 dígitos.
 * Coincide solo cuando ambos quedan en los mismos 10.
 */
export function phonesMatchLast10(left: string, right: string) {
  const a = normalizeCrmPhone(left);
  const b = normalizeCrmPhone(right);
  return a.length === 10 && a === b;
}
