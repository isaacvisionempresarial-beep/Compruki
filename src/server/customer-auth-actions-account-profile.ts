"use server";

import { revalidatePath } from "next/cache";
import {
  ensureCustomerProfile,
  getAuthUser,
  updateCustomerProfile,
  userHasPanelMembership,
} from "@/server/customer-auth";
import type { CustomerAuthState } from "@/server/customer-auth-actions-types";

export async function customerSaveProfileAction(
  _state: CustomerAuthState,
  formData: FormData,
): Promise<CustomerAuthState> {
  const user = await getAuthUser();
  if (!user || (await userHasPanelMembership(user.id))) {
    return { error: "Entra con tu cuenta de comprador.", message: null };
  }
  await ensureCustomerProfile(user);
  const displayName = String(formData.get("name") ?? "");
  const phone = String(formData.get("phone") ?? "");
  const emailOrderUpdates = formData.get("emailOrderUpdates") === "on";
  const result = await updateCustomerProfile(user.id, { displayName, phone, emailOrderUpdates });
  if (result.error) return { error: "No se pudo guardar el perfil.", message: null };
  revalidatePath("/tienda/cuenta");
  return { error: null, message: "Perfil guardado. No cambia pedidos ni cobra." };
}
