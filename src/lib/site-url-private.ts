/** True si el host es loopback o interno de Railway (no sirve para redirects públicos). */
export function isPrivateHost(host: string) {
  const name = host.toLowerCase().split(":")[0]?.trim() ?? "";
  return (
    !name ||
    name === "localhost" ||
    name === "127.0.0.1" ||
    name === "0.0.0.0" ||
    name === "::1" ||
    name.endsWith(".railway.internal")
  );
}
