export type LoginSearchParams = { modo?: string; error?: string };
export function parseLoginParams(params: LoginSearchParams) {
  const initialMode: "login" | "recovery" | "nueva-clave" = params.modo === "nueva-clave" ? "nueva-clave" : params.error === "enlace" ? "recovery" : "login";
  return { initialMode, linkError: params.error === "enlace", accessDenied: params.error === "sin-acceso", otherStore: params.error === "otra-tienda" };
}
