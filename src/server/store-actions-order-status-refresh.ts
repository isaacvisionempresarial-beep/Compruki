import { revalidatePath } from "next/cache";
import { refreshOrderScreens } from "@/server/store-actions-shared";

export function refreshOrderStatusScreens(orderId: string) {
  refreshOrderScreens();
  for (const path of ["/panel/catalogo", "/panel/rentabilidad", "/panel", `/tienda/pedido/${orderId}`]) revalidatePath(path);
}
