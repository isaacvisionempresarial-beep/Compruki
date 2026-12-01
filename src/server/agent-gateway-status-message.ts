type OpenAIProbe = { ok: boolean; keyConfigured: boolean; detail: string };

export function agentGatewayMessage(openai: OpenAIProbe): string {
  const openaiBit = openai.ok ? "OpenAI respondió a la prueba de conexión."
    : openai.keyConfigured ? `OpenAI no confirmó: ${openai.detail}` : "OpenAI no está conectado (falta OPENAI_API_KEY).";
  return openai.ok
    ? `Piloto P0-IA: Central, Explorador, Creador, Analista y borradores AG-05 usan OpenAI cuando responde; si no, reglas o plantilla con datos locales. Dropi no está conectado. Pedidos y checkout siguen por su cuenta.`
    : `Piloto P0-IA: Central, Explorador, Creador, Analista y AG-05 operan con datos locales (reglas/plantilla). ${openaiBit} Dropi no está conectado. Pedidos y checkout siguen por su cuenta.`;
}
