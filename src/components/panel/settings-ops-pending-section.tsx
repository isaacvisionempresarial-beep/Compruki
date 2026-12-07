import Link from "next/link";
import type { HealthChecks } from "@/server/health";
import { SettingsOpsPendingItems } from "@/components/panel/settings-ops-pending-items";
import { SettingsSectionShell } from "@/components/panel/settings-section-shell";

function commerceOpsReady(checks: HealthChecks) {
  return (
    checks.whatsappBotFaq &&
    checks.quickReplies &&
    checks.cronSecret &&
    checks.pushVapid &&
    checks.pushSubscriptions &&
    checks.ordersIndexed &&
    checks.customerPushSubscriptions &&
    checks.shippingIncludedFaq &&
    checks.loyaltyTables &&
    checks.groupedPurchaseSettings &&
    checks.prepaidPaymentSettings
  );
}

export function SettingsOpsPendingSection({ checks }: { checks: HealthChecks }) {
  if (commerceOpsReady(checks)) return null;
  return (
    <SettingsSectionShell eyebrow="Pendiente" title="Cerrar bot, push, puntos y compras agrupadas">
      <div className="-mt-2">
        <SettingsOpsPendingItems checks={checks} />
      </div>
      <nav aria-label="Atajos" className="mt-3 flex flex-wrap gap-2">
        <Link
          href="/panel/whatsapp"
          className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
        >
          WhatsApp / bot
        </Link>
        <Link
          href="/panel/ajustes"
          className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
        >
          Ajustes
        </Link>
      </nav>
    </SettingsSectionShell>
  );
}
