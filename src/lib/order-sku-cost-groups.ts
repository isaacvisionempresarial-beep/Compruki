import { skuCostScope } from "@/lib/order-costs";
import { fichaDrift, type StoredSkuLine } from "@/lib/order-drift";

export function nameList(numbers: string[]) {
  if (numbers.length <= 1) return numbers[0] ?? "";
  if (numbers.length === 2) return `${numbers[0]} y ${numbers[1]}`;
  return `${numbers.slice(0, -1).join(", ")} y ${numbers[numbers.length - 1]}`;
}

export function skuCostGroups(
  lines: StoredSkuLine[],
  current: { cost: number; shipping: number; commissions: number },
) {
  const drift = fichaDrift(lines, { price: null, ...current });
  const counted: string[] = [];
  const outside: string[] = [];
  const collected: string[] = [];
  for (const number of drift.costNumbers) {
    const line = lines.find((item) => item.number === number);
    const scope = skuCostScope(line?.status);
    if (scope === "fuera") outside.push(number);
    else if (scope === "cuentan") counted.push(number);
    if (line?.status === "entregado" && line.collected) collected.push(number);
  }
  return { counted, outside, collected };
}

export function skuCostGroupNote(groups: { counted: string[]; outside: string[]; collected: string[] }) {
  const parts: string[] = [];
  if (groups.counted.length === 1) {
    parts.push(`${groups.counted[0]} ya cuenta. Si copias el costo de hoy, su margen estimado pasa a usarlo. El total guardado no cambia.`);
  } else if (groups.counted.length > 1) {
    parts.push(`${nameList(groups.counted)} ya cuentan. Si copias el costo de hoy, su margen estimado pasa a usarlo. El total guardado no cambia.`);
  }
  if (groups.collected.length === 1) {
    parts.push(`${groups.collected[0]} ya está cobrado. La utilidad pasa a usar el costo de hoy. No es un cobro nuevo. El total guardado no cambia.`);
  } else if (groups.collected.length > 1) {
    parts.push(`${nameList(groups.collected)} ya están cobrados. La utilidad pasa a usar el costo de hoy. No es un cobro nuevo. El total guardado no cambia.`);
  }
  if (groups.outside.length === 1) {
    parts.push(`${groups.outside[0]} sigue fuera de la cuenta. Copiar el costo no lo mete al margen ni a la utilidad.`);
  } else if (groups.outside.length > 1) {
    parts.push(`${nameList(groups.outside)} siguen fuera de la cuenta. Copiar el costo no los mete al margen ni a la utilidad.`);
  }
  return parts.join(" ");
}