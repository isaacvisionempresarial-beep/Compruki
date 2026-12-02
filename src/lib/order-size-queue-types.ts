import type { SizeKind } from "@/lib/catalog";
import type { OrderStatus } from "@/lib/demo-data";

export type SizeLine = { sku: string; title: string; variant?: string; sizeKind?: SizeKind; unitCost?: number; unitShipping?: number; unitCommissions?: number };
export type SizeOrder = { status: OrderStatus; lines: SizeLine[]; department?: string };
