"use server";

import { emptyDropiQueue, type DropiQueueSnapshot } from "@/lib/dropi-provider";
import { loadDropiQueueSnapshot } from "@/server/dropi-connection-read-snapshot";
import { reconcileNotedDropiNumbers } from "@/server/dropi-connection-reconcile";

export { recordDropiAdvertisement } from "@/server/dropi-connection-read-advertisement";

export async function readDropiQueue(): Promise<DropiQueueSnapshot> {
  try {
    try {
      await reconcileNotedDropiNumbers();
    } catch {
      // La lectura sigue. Un fallo al conciliar no marca la tienda como conectada.
    }
    return await loadDropiQueueSnapshot();
  } catch {
    return emptyDropiQueue("No se pudo leer la cola. Dropi sigue sin estar conectado.");
  }
}
