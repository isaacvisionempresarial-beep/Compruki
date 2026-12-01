export const skuGroupsDriftSource = [
  {
    number: "P-2045",
    status: "pendiente_confirmacion" as const,
    phone: "3001234567",
    address: "Calle 10",
    lines: [{ sku: "SKU-1", unitPrice: 80_000, unitCost: 40_000, unitShipping: 8_000, unitCommissions: 2_000 }],
  },
];

export const skuGroupsCostLines = [
  { number: "P-2060", status: "confirmado" as const, unitPrice: 80_000, unitCost: 40_000, unitShipping: 8_000, unitCommissions: 2_000 },
  { number: "P-2061", status: "entregado" as const, collected: true, unitPrice: 80_000, unitCost: 40_000, unitShipping: 8_000, unitCommissions: 2_000 },
  { number: "P-2062", status: "pendiente_confirmacion" as const, unitPrice: 80_000, unitCost: 40_000, unitShipping: 8_000, unitCommissions: 2_000 },
  { number: "P-2063", status: "confirmado" as const, unitPrice: 80_000 },
];
