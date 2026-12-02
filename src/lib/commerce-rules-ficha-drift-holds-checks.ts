import type { TextCheck } from "@/lib/commerce-rules-expect-text";
import type { fichaDriftCaseNotes } from "@/lib/commerce-rules-ficha-drift-cases";
export function fichaDriftHoldChecks(notes: ReturnType<typeof fichaDriftCaseNotes>): TextCheck[] {
  return [
    [notes.pendingNote, ["P-2045 sigue pendiente y no entra al margen ni a la utilidad."], ["3001234567"]],
    [notes.cancelNote, ["P-2048 está cancelado y no entra al margen ni a la utilidad."]],
    [notes.incidenceNote, ["P-2049 está en incidencia y no suma como venta confirmada mientras dure."]],
    [notes.returnedNote, ["P-2050 está devuelto y el total guardado no entra a la utilidad."]],
    [notes.holdCancelado, ["Está cancelado"]], [notes.holdIncidencia, ["no suma como venta confirmada"]], [notes.holdDevuelto, ["no entra a la utilidad"]],
  ];
}
