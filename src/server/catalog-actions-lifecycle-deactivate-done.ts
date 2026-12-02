import { revalidatePath } from "next/cache";
import type { ProductLifecycleState } from "@/server/catalog-actions-types";

export function finishDeactivation({ sku, published }: { sku: string; published: boolean }): ProductLifecycleState {
  for (const path of ["/panel/catalogo", `/panel/catalogo/${sku}`, "/panel/rentabilidad", "/tienda", `/tienda/producto/${sku}`]) revalidatePath(path);
  return { error: null, message: `Marcado como no disponible. No se puede pedir. Sigue ${published ? "publicado" : "sin publicar"}. El precio no cambió.` };
}
