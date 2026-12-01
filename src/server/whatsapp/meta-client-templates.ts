import type { MetaWaEnv } from "@/server/whatsapp/env";
import { MetaApiError } from "@/server/whatsapp/meta-client-types";
import { metaRequest } from "@/server/whatsapp/meta-client-request";
import { validateWhatsAppTemplateInput } from "@/server/whatsapp/meta-client-templates-validate";

export { listWhatsAppTemplates } from "@/server/whatsapp/meta-client-templates-list";

/**
 * Envía una plantilla a revisión de Meta (misma lógica que ConexionIA).
 * POST /{waba-id}/message_templates
 */
export async function createWhatsAppTemplate(
  env: MetaWaEnv,
  input: {
    name: string;
    category: "MARKETING" | "UTILITY";
    language: string;
    body: string;
    variables: Array<{ position: number; example: string }>;
  },
): Promise<{ id: string | null; name: string; status: string }> {
  if (!env.businessAccountId) {
    throw new MetaApiError(422, "Falta META_WA_WABA_ID para crear plantillas.");
  }
  const { name, body, provided } = validateWhatsAppTemplateInput(input);

  const bodyComponent: Record<string, unknown> = { type: "BODY", text: body };
  if (provided.length) {
    bodyComponent.example = { body_text: [provided.map((variable) => variable.example.trim())] };
  }
  const result = await metaRequest(env, `${env.businessAccountId}/message_templates`, "POST", {
    name,
    language: input.language.trim() || "es",
    category: input.category,
    allow_category_change: true,
    components: [bodyComponent],
  });
  return { id: result.id ? String(result.id) : null, name, status: "PENDING" };
}
