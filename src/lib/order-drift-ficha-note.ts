import { fichaDriftHoldParts } from "@/lib/order-drift-ficha-note-holds";
import { fichaCostParts, fichaPriceParts } from "@/lib/order-drift-ficha-note-parts";
import type { FichaDrift } from "@/lib/order-drift-ficha-note-types";
export function fichaDriftNote(drift: FichaDrift, price: number | null) {
  return [...fichaPriceParts(drift, price), ...fichaCostParts(drift), ...fichaDriftHoldParts(drift)].join(" ");
}
