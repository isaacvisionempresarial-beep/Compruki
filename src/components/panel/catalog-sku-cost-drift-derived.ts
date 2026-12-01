export function driftLinkTitle(
  number: string,
  hold: { pending: string[]; cancel: string[]; incidence: string[]; returned: string[] },
) {
  if (hold.pending.includes(number) || hold.cancel.includes(number)) {
    return "No entra al margen ni a la utilidad.";
  }
  if (hold.incidence.includes(number)) {
    return "No suma como venta confirmada mientras dure.";
  }
  if (hold.returned.includes(number)) {
    return "El total guardado no entra a la utilidad.";
  }
  return "";
}