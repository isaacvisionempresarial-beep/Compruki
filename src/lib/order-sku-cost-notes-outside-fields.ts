export type OutsideCostField = { key: "unitCost" | "unitShipping" | "unitCommissions"; label: string; today: number };

export function outsideCostFields(current: { cost: number; shipping: number; commissions: number }): OutsideCostField[] {
  return [
    { key: "unitCost", label: "el costo", today: current.cost },
    { key: "unitShipping", label: "el envío estimado", today: current.shipping },
    { key: "unitCommissions", label: "las comisiones estimadas", today: current.commissions },
  ];
}
