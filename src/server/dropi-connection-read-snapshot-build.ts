import type { DropiQueueSnapshot } from "@/lib/dropi-provider";
import { type LinkRow, presentJob } from "@/server/dropi-connection-core";

export function buildDropiQueueSnapshot(input: {
  detail: string | null | undefined;
  credentialRef: string | null | undefined;
  links: LinkRow[];
}): DropiQueueSnapshot {
  const detail = input.detail?.trim()
    ? input.detail.trim()
    : "Sin autorización. No hay token ni contraseña guardados.";
  return {
    connection: {
      tableReady: true,
      status: "sin_autorizacion",
      passwordStored: false,
      tokenStored: false,
      appRegistered: false,
      detail: input.credentialRef
        ? `${detail} La referencia guardada no es un token usable. Sigue sin estar conectado.`
        : detail,
    },
    jobs: input.links.map(presentJob),
  };
}
