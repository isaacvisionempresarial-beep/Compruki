import Link from "next/link";
import type { HealthChecks } from "@/server/health";
import { SettingsOpsPendingItems } from "@/components/panel/settings-ops-pending-items";

export function SettingsOpsPendingSection({ checks }: { checks: HealthChecks }) {
  if (
    checks.whatsappBotFaq &&
    checks.quickReplies &&
    checks.cronSecret &&
    checks.pushVapid &&
    checks.pushSubscriptions
  ) {
    return null;
  }

  return (
    <section className="elevate-1 mt-4 rounded-[14px] border border-line bg-card px-4 py-3" aria-labelledby="ops-pendiente">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Ops</p>
      <h2 id="ops-pendiente" className="mt-0.5 text-sm font-semibold">
        Cerrar bot, Inbox y push
      </h2>
      <SettingsOpsPendingItems checks={checks} />
      <nav aria-label="Atajos" className="mt-3 flex flex-wrap gap-2">
        <Link
          href="/panel/whatsapp"
          className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
        >
          WhatsApp / bot
        </Link>
      </nav>
    </section>
  );
}
