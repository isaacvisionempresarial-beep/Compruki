import { createAdminSupabase } from "@/lib/supabase/admin";

/** 029 · push de clientes de la tienda. */
export async function probeCustomerPushSubscriptionsTable(): Promise<boolean> {
  try {
    const { error } = await createAdminSupabase().from("customer_push_subscriptions").select("id").limit(1);
    return !error || !/customer_push_subscriptions|schema cache|does not exist/i.test(error.message);
  } catch {
    return false;
  }
}

/** 031 · puntos / ledger. */
export async function probeLoyaltyTables(): Promise<boolean> {
  try {
    const sb = createAdminSupabase();
    const [settings, ledger] = await Promise.all([
      sb.from("loyalty_settings").select("tenant_id").limit(1),
      sb.from("loyalty_ledger").select("id").limit(1),
    ]);
    const missing = (message: string) => /loyalty_settings|loyalty_ledger|schema cache|does not exist/i.test(message);
    if (settings.error && missing(settings.error.message)) return false;
    if (ledger.error && missing(ledger.error.message)) return false;
    return true;
  } catch {
    return false;
  }
}

/** 032 + 033 · compras agrupadas con modo % / fijo. */
export async function probeGroupedPurchaseSettings(): Promise<boolean> {
  try {
    const { error } = await createAdminSupabase()
      .from("grouped_purchase_settings")
      .select("tenant_id, discount_mode, same_ship_discount_percent")
      .limit(1);
    return (
      !error ||
      !/grouped_purchase_settings|discount_mode|same_ship_discount_percent|schema cache|does not exist/i.test(
        error.message,
      )
    );
  } catch {
    return false;
  }
}

/** 030 · copy FAQ de envío incluido (soft). */
export async function probeShippingIncludedFaq(): Promise<boolean> {
  try {
    const { data, error } = await createAdminSupabase()
      .from("tenant_faq_entries")
      .select("answer")
      .ilike("question", "%flete%incluido%")
      .limit(5);
    if (error) return !/tenant_faq_entries|schema cache|does not exist/i.test(error.message);
    return (data ?? []).some((row) => /incluido/i.test(String(row.answer || "")));
  } catch {
    return false;
  }
}
