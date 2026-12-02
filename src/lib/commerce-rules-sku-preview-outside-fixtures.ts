import { order } from "@/lib/commerce-rules-fixtures"; const LINES = [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1, unitCost: 50_000, unitShipping: 8_000, unitCommissions: 2_000 }];
export const GUIDE = { sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 }; export const confirmed = (number: string) => order({ number, status: "confirmado" });
export const INSIDE = [order({ number: "P-2074", status: "confirmado", lines: LINES })]; export const OUTSIDE_ROWS = [confirmed("P-2080"), order({ number: "P-2081", status: "cancelado" })];
export const OUTSIDE_HAS = ["Fuera de este período", "el margen estimado de P-2080 pasa de $30.000 a $20.000", "La ficha también copia esos pedidos"]; export const OUTSIDE_LACKS = ["P-2081", "3001234567", "Calle 10"];
