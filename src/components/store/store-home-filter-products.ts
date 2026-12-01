import type { PublicProduct } from "@/server/catalog-store";

export function filterStoreHomeProducts(products: PublicProduct[], query: string, category: string) {
  const needle = query.trim().toLocaleLowerCase("es");
  return products.filter((product) => {
    const key = product.category.trim().toLocaleLowerCase("es");
    if (category === "sin" && key) return false;
    if (category !== "todas" && category !== "sin" && key !== category) return false;
    if (!needle) return true;
    const sizes = product.variants.join(" ");
    const sizeWord = product.sizeKind === "tamano" ? "tamaño tamaños" : product.sizeKind === "talla" ? "talla tallas" : "";
    const fields = [key, product.title, product.sku, product.highlights, product.answers, sizes];
    return fields.some((field) => field.toLocaleLowerCase("es").includes(needle)) || sizeWord.includes(needle);
  });
}
