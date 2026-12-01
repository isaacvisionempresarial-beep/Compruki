/** Mensaje seguro: nunca incluye la clave ni el cuerpo crudo de la API. */
export function safeOpenAIError(error: unknown) {
  if (!(error instanceof Error)) return "No se pudo contactar OpenAI.";
  const message = error.message.replace(/\s+/g, " ").trim();
  if (/incorrect api key|invalid api key|authentication/i.test(message)) {
    return "La clave de OpenAI no es válida o fue rechazada.";
  }
  if (/rate limit|429/i.test(message)) {
    return "OpenAI limitó la prueba por tasa. Reintenta en un momento.";
  }
  if (/timeout|timed out|AbortError/i.test(message)) {
    return "OpenAI no respondió a tiempo.";
  }
  if (/ENOTFOUND|ECONNREFUSED|fetch failed|network/i.test(message)) {
    return "No hubo red hacia OpenAI.";
  }
  return "OpenAI no confirmó la conexión.";
}