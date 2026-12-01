export const previewGuide = { sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 };

export const plannedProducts = [{ sku: "SKU-1", title: "Faja", price: 80_000, cost: 50_000, shipping: 8_000, commissions: 2_000 }];

export const plannedOrders = [
  { number: "P-2060", status: "confirmado" as const, lines: [{ sku: "SKU-1", unitPrice: 80_000, unitCost: 40_000, unitShipping: 8_000, unitCommissions: 2_000 }] },
];
