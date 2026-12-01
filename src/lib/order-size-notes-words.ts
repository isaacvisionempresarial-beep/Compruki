import type { sizeGapsForOrder } from "@/lib/order-size-gaps";

type SizeGap = ReturnType<typeof sizeGapsForOrder>[number];
export const words = (gap: SizeGap) => (gap.kind === "tamano" ? { noun: "tamaño", article: "el", Article: "El" } : { noun: "talla", article: "la", Article: "La" });
export const goneLead = (gap: SizeGap) => `${words(gap).Article} ${words(gap).noun} ${gap.chosen} de ${gap.title} ya no está en la ficha.`;
