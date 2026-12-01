export function savedMediaNote(kind: "fotos" | "video", reduced: boolean) {
  if (kind === "fotos" && reduced) return "Fotos listas (alguna se redujo). Guarda para aplicar.";
  return kind === "fotos" ? "Fotos listas. Guarda para aplicar." : "Video listo. Guarda para aplicar.";
}
