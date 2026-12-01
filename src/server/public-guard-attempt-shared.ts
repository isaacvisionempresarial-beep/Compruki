import { type AttemptRule } from "@/lib/attempt-budget";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { hashRateKey } from "@/server/public-guard-attempt-hash";

/**
 * Intenta el contador compartido en Supabase.
 * `null` = tabla/RPC ausente o error → usar memoria local.
 */
export async function takeSharedPublicAttempt(
  bucket: string,
  key: string,
  rule: AttemptRule,
): Promise<boolean | null> {
  try {
    const supabase = createAdminSupabase();
    const { data, error } = await supabase.rpc("take_public_rate_attempt", {
      p_bucket: bucket,
      p_key_hash: hashRateKey(`${bucket}:${key}`),
      p_limit: rule.limit,
      p_window_seconds: Math.max(1, Math.ceil(rule.windowMs / 1000)),
    });
    if (error) return null;
    return data === true;
  } catch {
    return null;
  }
}
