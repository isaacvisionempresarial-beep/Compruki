type HoldDrift = { pendingNumbers: string[]; cancelNumbers: string[]; incidenceNumbers: string[]; returnedNumbers: string[] };

function holdPart(numbers: string[], one: string, many: string) {
  if (numbers.length === 1) return [`${numbers[0]} ${one}`];
  return numbers.length > 1 ? [`${numbers.join(", ")} ${many}`] : [];
}

export function fichaDriftHoldParts(drift: HoldDrift) {
  return [
    ...holdPart(drift.pendingNumbers, "sigue pendiente y no entra al margen ni a la utilidad.", "siguen pendientes y no entran al margen ni a la utilidad."),
    ...holdPart(drift.cancelNumbers, "está cancelado y no entra al margen ni a la utilidad.", "están cancelados y no entran al margen ni a la utilidad."),
    ...holdPart(drift.incidenceNumbers, "está en incidencia y no suma como venta confirmada mientras dure.", "están en incidencia y no suman como venta confirmada mientras dure."),
    ...holdPart(drift.returnedNumbers, "está devuelto y el total guardado no entra a la utilidad.", "están devueltos y el total guardado no entra a la utilidad."),
  ];
}
