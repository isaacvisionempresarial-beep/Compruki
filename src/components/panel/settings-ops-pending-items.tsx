import { SettingsOpsPendingCron } from "@/components/panel/settings-ops-pending-cron";
import type { HealthChecks } from "@/server/health";

export function SettingsOpsPendingItems({ checks }: { checks: HealthChecks }) {
  return (
    <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-sm text-muted">
      {!checks.whatsappBotFaq ? (
        <li>
          Supabase SQL Editor → ejecuta{" "}
          <span className="font-semibold text-ink">024_whatsapp_bot_faq.sql</span> y{" "}
          <span className="font-semibold text-ink">025_dropi_faq_seeds.sql</span>.
        </li>
      ) : null}
      {!checks.quickReplies ? (
        <li>
          Supabase SQL Editor → ejecuta{" "}
          <span className="font-semibold text-ink">026_tenant_quick_replies.sql</span>.
        </li>
      ) : null}
      <SettingsOpsPendingCron cronSecret={checks.cronSecret} />
      {!checks.pushSubscriptions ? (
        <li>
          Supabase SQL Editor → ejecuta{" "}
          <span className="font-semibold text-ink">027_panel_push_subscriptions.sql</span>.
        </li>
      ) : null}
      {!checks.pushVapid ? (
        <li>
          Railway → <span className="font-semibold text-ink">NEXT_PUBLIC_VAPID_PUBLIC_KEY</span>,{" "}
          <span className="font-semibold text-ink">VAPID_PRIVATE_KEY</span> (
          <span className="font-semibold text-ink">npx web-push generate-vapid-keys</span>).
        </li>
      ) : null}
      {!checks.ordersIndexed ? (
        <li>
          Supabase SQL Editor → ejecuta{" "}
          <span className="font-semibold text-ink">028_orders_indexed_columns.sql</span>.
        </li>
      ) : null}
      {!checks.customerPushSubscriptions ? (
        <li>
          Supabase SQL Editor → ejecuta{" "}
          <span className="font-semibold text-ink">029_customer_push_subscriptions.sql</span>.
        </li>
      ) : null}
      {!checks.shippingIncludedFaq ? (
        <li>
          Supabase SQL Editor → ejecuta{" "}
          <span className="font-semibold text-ink">030_shipping_included_copy.sql</span>.
        </li>
      ) : null}
      {!checks.loyaltyTables ? (
        <li>
          Supabase SQL Editor → ejecuta{" "}
          <span className="font-semibold text-ink">031_customer_loyalty_points.sql</span>.
        </li>
      ) : null}
      {!checks.groupedPurchaseSettings ? (
        <li>
          Supabase SQL Editor → ejecuta{" "}
          <span className="font-semibold text-ink">032_grouped_purchase_settings.sql</span> y{" "}
          <span className="font-semibold text-ink">033_grouped_purchase_discount_mode.sql</span>.
        </li>
      ) : null}
      {!checks.prepaidPaymentSettings ? (
        <li>
          Supabase SQL Editor → ejecuta{" "}
          <span className="font-semibold text-ink">034_prepaid_payment_settings.sql</span>.
        </li>
      ) : null}
    </ol>
  );
}
