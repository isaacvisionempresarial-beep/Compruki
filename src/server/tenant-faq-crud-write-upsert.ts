import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { missingFaqTable } from "@/server/tenant-faq-types";
import { buildTenantFaqPayload } from "@/server/tenant-faq-crud-write-payload";

export async function upsertTenantFaqEntry(input: {
  id?: string;
  tenantId?: string;
  category: string;
  question: string;
  answer: string;
  keywords?: string;
  enabled?: boolean;
  sortOrder?: number;
}): Promise<{ error: string | null; id: string | null }> {
  const tenantId = input.tenantId ?? (await getPilotTenantId());
  const built = buildTenantFaqPayload({ ...input, tenantId });
  if (built.error || !built.payload) return { error: built.error, id: null };

  const supabase = createAdminSupabase();
  const payload = built.payload;

  if (input.id) {
    const { error } = await supabase
      .from("tenant_faq_entries")
      .update(payload)
      .eq("tenant_id", tenantId)
      .eq("id", input.id);
    if (error) {
      if (missingFaqTable(error.message)) {
        return { error: "Falta la migración 024_whatsapp_bot_faq.sql.", id: null };
      }
      return { error: error.message, id: null };
    }
    return { error: null, id: input.id };
  }

  const { data, error } = await supabase
    .from("tenant_faq_entries")
    .insert(payload)
    .select("id")
    .maybeSingle();
  if (error) {
    if (missingFaqTable(error.message)) {
      return { error: "Falta la migración 024_whatsapp_bot_faq.sql.", id: null };
    }
    return { error: error.message, id: null };
  }
  return { error: null, id: data?.id ? String(data.id) : null };
}
