import type { TextCheck } from "@/lib/commerce-rules-expect-text";
import type { costoDriftCaseNotes } from "@/lib/commerce-rules-costo-drift-cases";
const PENDING = "Sigue pendiente: no entra al margen ni a la utilidad.";
const NOW = "hoy tiene el costo en $50.000";
const THEN = "guardó el costo en $40.000";
export function costoDriftChecks(notes: ReturnType<typeof costoDriftCaseNotes>): TextCheck[] {
  return [
    [notes.movedNote, [NOW, THEN, "El total guardado no cambia"], ["envío estimado"]],
    [notes.freightNote, ["el envío estimado en $9.000", "guardó el envío estimado en $8.000"]], [notes.sameSheet, [], ["hoy tiene el costo", "3001234567"]],
    [notes.movedSheet, [PENDING, NOW, THEN, "Copiarlas no reescribe lo guardado"], ["3001234567", "Calle 10"]],
    [notes.closeMoved, [PENDING, "El cierre sigue con el costo guardado", `P-2033. La ficha de Faja ${NOW}`, THEN, "Registrados: $80.000"], ["3001234567", "Calle 10"]],
    [notes.closeSame, [], ["hoy tiene el costo"]], [notes.closeEmpty, [], ["hoy tiene el costo"]],
  ];
}
