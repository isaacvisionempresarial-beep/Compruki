import type { RegisteredStoreAccount } from "@/server/customer-auth-types";
import { mapRegisteredStoreAccounts } from "@/server/customer-auth-accounts-map";
import { loadRegisteredAccountSources } from "@/server/customer-auth-accounts-load";

/** Cuentas de comprador (Auth), con o sin pedidos. Excluye miembros del panel. */
export async function listRegisteredStoreAccounts(): Promise<RegisteredStoreAccount[]> {
  return mapRegisteredStoreAccounts(await loadRegisteredAccountSources());
}
