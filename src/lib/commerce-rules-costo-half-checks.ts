import type { TextCheck } from "@/lib/commerce-rules-expect-text";
import type { buildCostoHalfCase } from "@/lib/commerce-rules-costo-half-case";
import { HALF_NOTE_TEXTS, OUTSIDE_MIX_TEXTS } from "@/lib/commerce-rules-costo-half-expectations";
const SHEET_HAS = ["Siguiente paso: Copiar costo y cifras.", "la misma copia anota lo que falta y reemplaza lo que ya no coincide"];
export function costoHalfChecks({ halfNote, halfSheet, outsideMix }: ReturnType<typeof buildCostoHalfCase>): TextCheck[] {
  return [
    [halfNote, HALF_NOTE_TEXTS, ["Si las usas", "3001234567"]],
    [halfSheet, SHEET_HAS, ["Ese costo no es el siguiente paso", "3001234567", "Calle 10"]],
    [outsideMix, OUTSIDE_MIX_TEXTS, ["ya cuenta"]],
  ];
}
