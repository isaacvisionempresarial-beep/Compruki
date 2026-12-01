/** Quita nombres de plataformas de proveedor del copy que ve el comprador. */
export function scrubPublicCopy(value: string) {
  return value
    .replace(/\bNo viene de Dropi\.?/gi, "")
    .replace(/\bDropi no está conectado\.?/gi, "")
    .replace(/\b(?:texto para |número de |número ya anotado en )?Dropi\b/gi, "")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\s+([.,;:!?])/g, "$1")
    .replace(/\(\s*\)/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/\.\s*\./g, ".")
    .trim();
}
