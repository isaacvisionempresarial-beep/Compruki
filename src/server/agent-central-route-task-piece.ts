export function piece(count: number, one: string, many: string) {
  if (count === 0) return "";
  return `${count} ${count === 1 ? one : many}`;
}