export function whatsAppInboundSummary(callbackReady: boolean, wabaSubscribed: boolean, notes: string[]) {
  if (callbackReady) {
    const parts = ["Webhook de Compruki activo"];
    if (wabaSubscribed) parts.push("app suscrita a la cuenta");
    return `${parts.join("; ")}${notes.length ? `. ${notes.join(". ")}` : ""}.`;
  }
  return (
    "Callback no confirmado por API. Deja «Suscribir webhooks» ON en Meta y prueba un mensaje entrante." +
    (notes.length ? ` ${notes.join(". ")}.` : "")
  );
}
