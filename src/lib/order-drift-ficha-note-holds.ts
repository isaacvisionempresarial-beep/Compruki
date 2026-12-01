export function fichaDriftHoldParts(drift: {
  pendingNumbers: string[];
  cancelNumbers: string[];
  incidenceNumbers: string[];
  returnedNumbers: string[];
}) {
  const parts: string[] = [];
  if (drift.pendingNumbers.length === 1) {
    parts.push(`${drift.pendingNumbers[0]} sigue pendiente y no entra al margen ni a la utilidad.`);
  } else if (drift.pendingNumbers.length > 1) {
    parts.push(`${drift.pendingNumbers.join(", ")} siguen pendientes y no entran al margen ni a la utilidad.`);
  }
  if (drift.cancelNumbers.length === 1) {
    parts.push(`${drift.cancelNumbers[0]} está cancelado y no entra al margen ni a la utilidad.`);
  } else if (drift.cancelNumbers.length > 1) {
    parts.push(`${drift.cancelNumbers.join(", ")} están cancelados y no entran al margen ni a la utilidad.`);
  }
  if (drift.incidenceNumbers.length === 1) {
    parts.push(`${drift.incidenceNumbers[0]} está en incidencia y no suma como venta confirmada mientras dure.`);
  } else if (drift.incidenceNumbers.length > 1) {
    parts.push(`${drift.incidenceNumbers.join(", ")} están en incidencia y no suman como venta confirmada mientras dure.`);
  }
  if (drift.returnedNumbers.length === 1) {
    parts.push(`${drift.returnedNumbers[0]} está devuelto y el total guardado no entra a la utilidad.`);
  } else if (drift.returnedNumbers.length > 1) {
    parts.push(`${drift.returnedNumbers.join(", ")} están devueltos y el total guardado no entra a la utilidad.`);
  }
  return parts;
}
