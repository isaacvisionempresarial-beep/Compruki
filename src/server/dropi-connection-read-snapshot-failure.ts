import { emptyDropiQueue } from "@/lib/dropi-provider";
import { missingTable } from "@/server/dropi-connection-core";

export function dropiQueueReadFailure(what: "conexión" | "cola", message: string) {
  const tail = "Dropi sigue sin estar conectado.";
  return emptyDropiQueue(
    missingTable(message)
      ? `Falta la tabla de ${what === "cola" ? "la cola" : what}. Corre 011_dropi_connection.sql en Supabase. ${tail}`
      : `No se pudo leer ${what === "cola" ? "la cola" : "la conexión"}. ${tail}`,
  );
}
