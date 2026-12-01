import { revalidatePath } from "next/cache";
import { refreshOrderScreens } from "@/server/store-actions-shared";

export function revalidateCatalogCostPaths(sku?: string) {
  refreshOrderScreens();
  const paths = ["/panel/catalogo", "/panel/rentabilidad", "/panel"];
  if (sku !== undefined) paths.splice(1, 0, `/panel/catalogo/${encodeURIComponent(sku.trim().toUpperCase())}`);
  for (const path of paths) revalidatePath(path);
}
