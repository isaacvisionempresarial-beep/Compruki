export function nameList(numbers: string[]) {
  if (numbers.length <= 1) return numbers[0] ?? "";
  if (numbers.length === 2) return `${numbers[0]} y ${numbers[1]}`;
  return `${numbers.slice(0, -1).join(", ")} y ${numbers[numbers.length - 1]}`;
}

function groupPart(numbers: string[], one: string, many: string) {
  if (numbers.length === 1) return [`${numbers[0]} ${one}`];
  return numbers.length > 1 ? [`${nameList(numbers)} ${many}`] : [];
}

export function skuCostGroupNote(groups: { counted: string[]; outside: string[]; collected: string[] }) {
  return [
    ...groupPart(groups.counted, "ya cuenta. Si copias el costo de hoy, su margen estimado pasa a usarlo. El total guardado no cambia.", "ya cuentan. Si copias el costo de hoy, su margen estimado pasa a usarlo. El total guardado no cambia."),
    ...groupPart(groups.collected, "ya está cobrado. La utilidad pasa a usar el costo de hoy. No es un cobro nuevo. El total guardado no cambia.", "ya están cobrados. La utilidad pasa a usar el costo de hoy. No es un cobro nuevo. El total guardado no cambia."),
    ...groupPart(groups.outside, "sigue fuera de la cuenta. Copiar el costo no lo mete al margen ni a la utilidad.", "siguen fuera de la cuenta. Copiar el costo no los mete al margen ni a la utilidad."),
  ].join(" ");
}
