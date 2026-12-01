import type { DropiAdvertisement } from "@/server/dropi-read-types";

export function advertisementTimeout(): DropiAdvertisement {
  return {
    state: "sin_respuesta",
    detail: "El servidor oficial no contestó a tiempo. Conectar sigue bloqueado. La contraseña no se pide aquí.",
  };
}

export function advertisementUnusable(): DropiAdvertisement {
  return {
    state: "respuesta_no_usable",
    detail: "La respuesta salió del servidor oficial o redirigió. No la seguí. Conectar sigue bloqueado.",
  };
}

export function advertisementNamedHost(named: string): DropiAdvertisement {
  return {
    state: "anuncia_autorizacion",
    detail: `Anuncia autorización en ${named}. Esta aplicación no está registrada: no hay client_id ni token. La contraseña no se pide aquí. El total guardado no cambió.`,
  };
}

export function advertisementNoAuthServer(): DropiAdvertisement {
  return {
    state: "sin_documento",
    detail: "Contestó, pero no anunció un servidor de autorización en dropi.co. Conectar sigue bloqueado. La contraseña no se pide aquí.",
  };
}

export function advertisementMissingDocument(): DropiAdvertisement {
  return {
    state: "sin_documento",
    detail: "No publicó el documento de autorización. Conectar sigue bloqueado. La contraseña no se pide aquí. El total guardado no cambió.",
  };
}
