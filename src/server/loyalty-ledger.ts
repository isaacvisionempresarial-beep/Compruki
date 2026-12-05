import { createAdminSupabase } from "@/lib/supabase/admin";
import type { LoyaltyLedgerEntry, LoyaltyLedgerReason } from "@/lib/loyalty-types";
import { getPilotTenantId } from "@/server/tenant";

export async function getLoyaltyBalance(userId: string, tenantId?: string): Promise<number> {
  if (!userId) return 0;
  try {
    const id = tenantId ?? (await getPilotTenantId());
    const { data, error } = await createAdminSupabase()
      .from("loyalty_ledger")
      .select("delta")
      .eq("tenant_id", id)
      .eq("user_id", userId)
      .limit(5000);
    if (error || !data) return 0;
    return data.reduce((sum, row) => sum + Number((row as { delta?: number }).delta ?? 0), 0);
  } catch {
    return 0;
  }
}

export async function listLoyaltyLedger(userId: string, tenantId?: string, limit = 30): Promise<LoyaltyLedgerEntry[]> {
  if (!userId) return [];
  try {
    const id = tenantId ?? (await getPilotTenantId());
    const { data, error } = await createAdminSupabase()
      .from("loyalty_ledger")
      .select("id, user_id, order_id, order_number, delta, reason, note, created_at")
      .eq("tenant_id", id)
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(limit);
    if (error || !data) return [];
    return data.map((row) => {
      const item = row as Record<string, unknown>;
      return {
        id: String(item.id),
        userId: String(item.user_id),
        orderId: String(item.order_id ?? ""),
        orderNumber: String(item.order_number ?? ""),
        delta: Number(item.delta ?? 0),
        reason: String(item.reason) as LoyaltyLedgerReason,
        note: String(item.note ?? ""),
        createdAt: String(item.created_at ?? ""),
      };
    });
  } catch {
    return [];
  }
}

async function insertLedger(input: {
  tenantId: string;
  userId: string;
  orderId?: string;
  orderNumber?: string;
  delta: number;
  reason: LoyaltyLedgerReason;
  note?: string;
}): Promise<{ error: string | null; skipped?: boolean }> {
  if (!input.userId || !input.delta) return { error: null, skipped: true };
  const { error } = await createAdminSupabase().from("loyalty_ledger").insert({
    tenant_id: input.tenantId,
    user_id: input.userId,
    order_id: input.orderId || null,
    order_number: (input.orderNumber || "").slice(0, 40),
    delta: input.delta,
    reason: input.reason,
    note: (input.note || "").slice(0, 240),
  });
  if (error) {
    if (/duplicate|unique/i.test(error.message)) return { error: null, skipped: true };
    return { error: error.message };
  }
  return { error: null };
}

export async function earnLoyaltyForOrder(input: {
  userId: string;
  orderId: string;
  orderNumber: string;
  points: number;
  note?: string;
  tenantId?: string;
}): Promise<{ error: string | null; skipped?: boolean }> {
  if (input.points <= 0) return { error: null, skipped: true };
  const tenantId = input.tenantId ?? (await getPilotTenantId());
  return insertLedger({
    tenantId,
    userId: input.userId,
    orderId: input.orderId,
    orderNumber: input.orderNumber,
    delta: Math.floor(input.points),
    reason: "earn",
    note: input.note ?? "Compra entregada y cobrada",
  });
}

export async function reverseLoyaltyForOrder(input: {
  userId: string;
  orderId: string;
  orderNumber: string;
  note?: string;
  tenantId?: string;
}): Promise<{ error: string | null; skipped?: boolean }> {
  const tenantId = input.tenantId ?? (await getPilotTenantId());
  const { data } = await createAdminSupabase()
    .from("loyalty_ledger")
    .select("delta")
    .eq("tenant_id", tenantId)
    .eq("order_id", input.orderId)
    .eq("reason", "earn")
    .maybeSingle();
  const earned = Number((data as { delta?: number } | null)?.delta ?? 0);
  if (earned <= 0) return { error: null, skipped: true };
  return insertLedger({
    tenantId,
    userId: input.userId,
    orderId: input.orderId,
    orderNumber: input.orderNumber,
    delta: -earned,
    reason: "reverse_earn",
    note: input.note ?? "Reverso por devolución o cobro anulado",
  });
}

export async function redeemLoyaltyForOrder(input: {
  userId: string;
  orderId: string;
  orderNumber: string;
  points: number;
  note?: string;
  tenantId?: string;
}): Promise<{ error: string | null; skipped?: boolean }> {
  if (input.points <= 0) return { error: null, skipped: true };
  const tenantId = input.tenantId ?? (await getPilotTenantId());
  const balance = await getLoyaltyBalance(input.userId, tenantId);
  if (balance < input.points) return { error: "No tienes puntos suficientes." };
  return insertLedger({
    tenantId,
    userId: input.userId,
    orderId: input.orderId,
    orderNumber: input.orderNumber,
    delta: -Math.floor(input.points),
    reason: "redeem",
    note: input.note ?? "Canje en compra",
  });
}

export async function restoreLoyaltyRedeem(input: {
  userId: string;
  orderId: string;
  orderNumber: string;
  note?: string;
  tenantId?: string;
}): Promise<{ error: string | null; skipped?: boolean }> {
  const tenantId = input.tenantId ?? (await getPilotTenantId());
  const { data } = await createAdminSupabase()
    .from("loyalty_ledger")
    .select("delta")
    .eq("tenant_id", tenantId)
    .eq("order_id", input.orderId)
    .eq("reason", "redeem")
    .maybeSingle();
  const redeemed = Number((data as { delta?: number } | null)?.delta ?? 0);
  if (redeemed >= 0) return { error: null, skipped: true };
  return insertLedger({
    tenantId,
    userId: input.userId,
    orderId: input.orderId,
    orderNumber: input.orderNumber,
    delta: Math.abs(redeemed),
    reason: "restore_redeem",
    note: input.note ?? "Devolución de puntos por cancelación",
  });
}
