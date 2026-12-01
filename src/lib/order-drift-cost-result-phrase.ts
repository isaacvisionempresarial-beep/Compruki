export function orderPhrase(numbers: string[]) {
  if (numbers.length === 0) return "Estos pedidos";
  if (numbers.length === 1) return numbers[0];
  if (numbers.length === 2) return `${numbers[0]} y ${numbers[1]}`;
  return `${numbers.slice(0, -1).join(", ")} y ${numbers[numbers.length - 1]}`;
}
