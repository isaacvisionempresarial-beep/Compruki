import type { DriftLine } from "@/lib/order-drift-types";

export function storedAmounts(lines: DriftLine[], pick: (line: DriftLine) => number | undefined, current: number) {
  const values = new Set<number>();
  for (const line of lines) {
    const value = pick(line);
    if (typeof value === "number" && value !== current) values.add(value);
  }
  return [...values];
}
