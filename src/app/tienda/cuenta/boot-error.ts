export function bootErrorMessage(code: string | undefined) {
  if (code === "google") return "No se pudo abrir Google. Revisa el proveedor en Supabase o intenta con correo.";
  if (code === "enlace") return "El enlace no es válido o ya venció. Pide otro.";
  if (code === "limite") return "Demasiados intentos. Espera unos minutos.";
  return null;
}
