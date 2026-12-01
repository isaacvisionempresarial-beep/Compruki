import type { SizeKind } from "@/lib/catalog";

export type CustomerCartLine = {
  sku: string;
  quantity: number;
  variant: string;
  sizeKind?: SizeKind;
};

export function missingCartTable(message: string) {
  return message.includes("schema cache") || message.includes("does not exist");
}
