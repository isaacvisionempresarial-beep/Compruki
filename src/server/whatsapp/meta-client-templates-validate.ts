import { MetaApiError } from "@/server/whatsapp/meta-client-types";

export function validateWhatsAppTemplateInput(input: {
  name: string;
  body: string;
  variables: Array<{ position: number; example: string }>;
}): { name: string; body: string; provided: Array<{ position: number; example: string }> } {
  const name = input.name.trim().toLowerCase();
  if (!/^[a-z0-9_]{2,512}$/.test(name)) {
    throw new MetaApiError(
      422,
      "El nombre debe ser minúsculas, números o _ (ej. saludo_compruki).",
    );
  }
  const body = input.body.trim();
  if (!body) throw new MetaApiError(422, "Escribe el texto de la plantilla.");
  if (body.replace(/{{\d+}}/g, "").includes("{{") || body.replace(/{{\d+}}/g, "").includes("}}")) {
    throw new MetaApiError(422, "Usa variables numéricas con el formato {{1}}, {{2}}.");
  }
  if (/^{{\d+}}/.test(body) || /{{\d+}}$/.test(body)) {
    throw new MetaApiError(
      422,
      "Meta no permite una variable al inicio o al final. Añade texto antes y después.",
    );
  }
  const matches = [...body.matchAll(/{{(\d+)}}/g)].map((match) => Number(match[1]));
  const positions = [...new Set(matches)].sort((a, b) => a - b);
  if (positions.some((position, index) => position !== index + 1)) {
    throw new MetaApiError(422, "Las variables deben comenzar en {{1}} y continuar sin saltos.");
  }
  const provided = [...input.variables].sort((a, b) => a.position - b.position);
  if (
    provided.length !== positions.length ||
    provided.some((variable, index) => variable.position !== positions[index])
  ) {
    throw new MetaApiError(422, "Completa un ejemplo para cada variable {{n}} del texto.");
  }
  if (provided.some((variable) => !variable.example.trim())) {
    throw new MetaApiError(422, "Los ejemplos de variable no pueden ir vacíos.");
  }
  return { name, body, provided };
}
