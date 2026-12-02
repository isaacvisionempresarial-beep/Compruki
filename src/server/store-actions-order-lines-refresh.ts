import { revalidatePath } from "next/cache";
import { refreshOrderScreens } from "@/server/store-actions-shared";
export function refreshOrderLineScreens(orderId: string) {
  refreshOrderScreens();
  revalidatePath("/panel"); revalidatePath("/panel/catalogo"); revalidatePath("/panel/rentabilidad"); revalidatePath(`/tienda/pedido/${orderId}`);
}
