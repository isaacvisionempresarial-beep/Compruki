import { useMemo, useState } from "react";
import type { PublicProduct } from "@/server/catalog-store";
import { filterStoreHomeProducts } from "@/components/store/store-home-filter-products";
import { useStoreHomeCategories } from "@/components/store/store-home-categories";

export function useStoreHomeFilters(products: PublicProduct[]) {
  const [query, setQuery] = useState(""), [category, setCategory] = useState("todas");
  const categories = useStoreHomeCategories(products);
  const hasUncategorized = products.some((product) => !product.category.trim());
  const visible = useMemo(() => filterStoreHomeProducts(products, query, category), [products, query, category]);
  return { query, setQuery, category, setCategory, categories, hasUncategorized, visible };
}
