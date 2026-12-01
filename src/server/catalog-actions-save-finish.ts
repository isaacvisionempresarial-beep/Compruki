import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

/** Refresca pantallas del producto y redirige si es nuevo o cambió el SKU. */
export function finishSavedProduct(formData: FormData, savedSku: string) {
  for (const path of ["/panel/catalogo", `/panel/catalogo/${savedSku}`, "/panel/rentabilidad", "/tienda", `/tienda/producto/${savedSku}`]) revalidatePath(path);
  const created = !String(formData.get("id") ?? "");
  const previousSku = String(formData.get("previousSku") ?? "");
  if (created || previousSku.trim().toUpperCase() !== savedSku) redirect(`/panel/catalogo/${savedSku}`);
}
