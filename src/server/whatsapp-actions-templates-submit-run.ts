import { requireMetaWaEnv } from "@/server/whatsapp/env";
import { createWhatsAppTemplate } from "@/server/whatsapp/meta-client";
import { parseWhatsAppTemplateForm } from "@/server/whatsapp-actions-templates-parse";
import type { WhatsAppActionState } from "@/server/whatsapp-actions-types";
import { buildTemplateSubmitError, buildTemplateSubmitSuccess } from "@/server/whatsapp-actions-templates-submit-result";

export async function runTemplateSubmit(tenantId: string, formData: FormData): Promise<WhatsAppActionState> {
  const parsed = parseWhatsAppTemplateForm(formData);
  try {
    const env = requireMetaWaEnv(), created = await createWhatsAppTemplate(env, parsed);
    return buildTemplateSubmitSuccess({ tenantId, env, createdName: created.name });
  } catch (error) { return buildTemplateSubmitError(tenantId, error); }
}
