import type { OrderStatus } from "@/lib/demo-data";
import type { StoreOrder } from "@/lib/store-order";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { sendCustomerOrderStatusEmail } from "@/server/customer-mail-send";

async function wantsEmailUpdates(userId: string | undefined) {
  if (!userId) return false;
  try {
    const supabase = createAdminSupabase();
    const { data, error } = await supabase
      .from("customer_profiles")
      .select("email_order_updates")
      .eq("user_id", userId)
      .maybeSingle();
    if (error || !data) return true;
    return data.email_order_updates !== false;
  } catch {
    return true;
  }
}

/**
 * Aviso de cambio de estado. Best-effort: sin RESEND_API_KEY no falla el pedido.
 */
export async function notifyCustomerOrderStatus(order: StoreOrder, previousStatus: OrderStatus) {
  if (!order.customerEmail?.includes("@")) return { sent: false, reason: "sin-correo" as const };
  if (order.status === previousStatus) return { sent: false, reason: "sin-cambio" as const };
  if (!(await wantsEmailUpdates(order.customerUserId))) {
    return { sent: false, reason: "opt-out" as const };
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.EMAIL_FROM?.trim() || "COMPRUKI <onboarding@resend.dev>";
  if (!apiKey) {
    console.info("[customer-mail] RESEND_API_KEY ausente; no se envió aviso de", order.number);
    return { sent: false, reason: "sin-proveedor" as const };
  }

  return sendCustomerOrderStatusEmail(order, apiKey, from);
}
