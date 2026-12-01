import type { MetaWaEnv } from "@/server/whatsapp/env";
import { MetaApiError, type WhatsAppTemplateInfo } from "@/server/whatsapp/meta-client-types";
import { metaRequest } from "@/server/whatsapp/meta-client-request";
import { validateWhatsAppTemplateInput } from "@/server/whatsapp/meta-client-templates-validate";

export async function listWhatsAppTemplates(env: MetaWaEnv): Promise<WhatsAppTemplateInfo[]> {
  if (!env.businessAccountId) return [];
  const result = await metaRequest(
    env,
    `${env.businessAccountId}/message_templates?limit=100&fields=id,name,language,status,category,rejected_reason,components`,
    "GET",
  );
  const rows = Array.isArray(result.data) ? result.data : [];
  return rows
    .filter((row) => row.name)
    .map((row) => ({
      id: String(row.id || ""),
      name: String(row.name || ""),
      language: String(row.language || ""),
      status: String(row.status || ""),
      category: String(row.category || ""),
      body: row.components?.find((part) => part.type === "BODY")?.text || "",
      rejectedReason: String(row.rejected_reason || ""),
    }));
}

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
