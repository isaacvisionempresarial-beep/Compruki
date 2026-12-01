import { useMemo, useState } from "react";
import type { PublicProduct } from "@/server/catalog-store";

export function useStoreHomeFilters(products: PublicProduct[]) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("todas");
  const categories = useMemo(() => {
    const seen = new Map<string, string>();
    for (const product of products) {
      const label = product.category.trim();
      if (!label) continue;
      const key = label.toLocaleLowerCase("es");
      if (!seen.has(key)) seen.set(key, label);
    }
    return [...seen.entries()].sort((a, b) => a[1].localeCompare(b[1], "es"));
  }, [products]);
  const hasUncategorized = products.some((product) => !product.category.trim());
  const visible = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase("es");
    return products.filter((product) => {
      const key = product.category.trim().toLocaleLowerCase("es");
      if (category === "sin" && key) return false;
      if (category !== "todas" && category !== "sin" && key !== category) return false;
      if (!needle) return true;
      const sizes = product.variants.join(" ");
      const sizeWord = product.sizeKind === "tamano" ? "tamaño tamaños" : product.sizeKind === "talla" ? "talla tallas" : "";
      return (
        key.includes(needle) ||
        product.title.toLocaleLowerCase("es").includes(needle) ||
        product.sku.toLocaleLowerCase("es").includes(needle) ||
        product.highlights.toLocaleLowerCase("es").includes(needle) ||
        product.answers.toLocaleLowerCase("es").includes(needle) ||
        sizes.toLocaleLowerCase("es").includes(needle) ||
        sizeWord.includes(needle)
      );
    });
  }, [products, query, category]);
  return { query, setQuery, category, setCategory, categories, hasUncategorized, visible };
}
