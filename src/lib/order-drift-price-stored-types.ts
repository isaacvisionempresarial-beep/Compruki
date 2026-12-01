import type { OrderStatus } from "@/lib/demo-data";
import type { DriftLine } from "@/lib/order-drift-types";

export type StoredOrderInput = {
  number: string; status?: OrderStatus; collected?: boolean;
  lines: Array<Pick<DriftLine, "sku" | "unitPrice" | "unitCost" | "unitShipping" | "unitCommissions">>;
};
