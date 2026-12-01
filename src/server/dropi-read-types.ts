export type DropiProbe = {
  state: "pide_autorizacion" | "sin_respuesta" | "saludo_sin_cuenta" | "respuesta_no_usable";
  detail: string;
};

export type DropiAdvertisement = {
  state: "anuncia_autorizacion" | "sin_documento" | "sin_respuesta" | "respuesta_no_usable";
  detail: string;
};
