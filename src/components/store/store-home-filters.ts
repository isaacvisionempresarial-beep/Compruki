import { useMemo, useState } from "react";
import type { PublicProduct } from "@/server/catalog-store";
import { filterStoreHomeProducts } from "@/components/store/store-home-filter-products";

export function useStoreHomeFilters(products: PublicProduct[]) {
  const [query, setQuery] = useState(""), [category, setCategory] = useState("todas");
  const categories = useMemo(() => {
    const seen = new Map<string, string>();
    for (const product of products) {
      const label = product.category.trim(), key = label.toLocaleLowerCase("es");
      if (!label) continue;
      if (!seen.has(key)) seen.set(key, label);
    }
    return [...seen.entries()].sort((a, b) => a[1].localeCompare(b[1], "es"));
  }, [products]);
  const hasUncategorized = products.some((product) => !product.category.trim());
  const visible = useMemo(() => filterStoreHomeProducts(products, query, category), [products, query, category]);
  return { query, setQuery, category, setCategory, categories, hasUncategorized, visible };
}
