/** Cierre de la frase con el motivo dicho por la tienda, o un punto si no hay. */
export function reasonTail(reason: string) {
  const spoken = reason.trim().replace(/\s+/g, " ");
  const detail = spoken ? (/[.!?]$/.test(spoken) ? spoken : `${spoken}.`) : "";
  return detail ? `: ${detail}` : ".";
}
