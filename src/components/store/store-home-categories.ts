import { useMemo } from "react";
import type { PublicProduct } from "@/server/catalog-store";

export function useStoreHomeCategories(products: PublicProduct[]) {
  return useMemo(() => {
    const seen = new Map<string, string>();
    for (const product of products) {
      const label = product.category.trim(), key = label.toLocaleLowerCase("es");
      if (!label) continue;
      if (!seen.has(key)) seen.set(key, label);
    }
    return [...seen.entries()].sort((a, b) => a[1].localeCompare(b[1], "es"));
  }, [products]);
}
