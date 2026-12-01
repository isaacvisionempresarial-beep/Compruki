type StatusError = {
  code?: number;
  message?: string;
  title?: string;
  error_data?: { details?: string };
};

export function deliveryStatusDetail(error: StatusError | undefined): string {
  let detail = error?.error_data?.details || error?.message || error?.title || "";
  if (error?.code === 131047) {
    detail = "Ventana de 24 h cerrada; usa una plantilla aprobada.";
  }
  if (error?.code === 131042) {
    detail = "Configura país, moneda y método de pago en Meta Business.";
  }
  return detail;
}
