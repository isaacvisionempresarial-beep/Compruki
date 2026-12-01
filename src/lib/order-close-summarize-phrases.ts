export function orderCountPhrase(count: number) {
  return count === 1 ? "1 pedido" : `${count} pedidos`;
}

export function listedNumbers(numbers: string[]) {
  return numbers.length > 0 ? ` ${numbers.join(", ")}.` : "";
}
