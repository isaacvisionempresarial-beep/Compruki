import { revalidatePath } from "next/cache";
import { saveFreight } from "@/server/order-store";
import { readPesos, refreshOrderScreens } from "@/server/store-actions-shared";
import type { UpdateOrderState } from "@/server/store-actions-types";

export async function saveFreightFromForm(orderId: string, formData: FormData, actorName: string): Promise<UpdateOrderState> {
  const pesos = (name: string, label: string) => readPesos(String(formData.get(name) ?? ""), label);
  const shipping = pesos("actualShipping", "el flete"), returning = pesos("returnFreight", "el flete"), collection = pesos("collectionCost", "el recaudo");
  if (shipping.error || returning.error || collection.error) return { error: shipping.error ?? returning.error ?? collection.error, orderId };
  const result = await saveFreight(orderId, { actualShipping: shipping.value, returnFreight: returning.value, collectionCost: collection.value }, actorName);
  if (result.error || !result.order) return { error: result.error ?? "No se pudo guardar el flete.", orderId };
  refreshOrderScreens(); revalidatePath("/panel/catalogo"); revalidatePath("/panel/rentabilidad"); revalidatePath("/panel");
  return { error: null, orderId };
}
