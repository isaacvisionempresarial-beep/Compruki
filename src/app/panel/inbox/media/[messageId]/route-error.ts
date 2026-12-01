import { MetaApiError } from "@/server/whatsapp/meta-client";

/** Respuesta de error cuando Meta no entrega el archivo (422 se muestra como 404). */
export function mediaErrorResponse(error: unknown) {
  const status = error instanceof MetaApiError ? error.status : 502;
  const text = error instanceof Error ? error.message : "No se pudo descargar el archivo de Meta.";
  return new Response(`${text} Si pasaron más de ~7 días y no hay copia local, Meta ya no lo entrega.`, {
    status: status === 422 ? 404 : status,
  });
}
