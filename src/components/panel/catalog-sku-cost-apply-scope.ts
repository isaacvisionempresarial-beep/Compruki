export function skuCostApplyScopeData(sku: string, scope: "cuentan" | "fuera") {
  const data = new FormData();
  data.set("sku", sku);
  data.set("scope", scope === "cuentan" ? "cuentan" : "fuera");
  return data;
}
