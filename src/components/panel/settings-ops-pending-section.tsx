import Link from "next/link";
import type { HealthChecks } from "@/server/health";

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
        {!checks.cronSecret ? (
          <li>
            Railway → variable <span className="font-semibold text-ink">CRON_SECRET</span> + Cron Job a{" "}
            <span className="font-semibold text-ink">/api/cron/whatsapp-bot</span> cada 10–15 min.
          </li>
        ) : (
          <li>
            Si ya hay secreto: crea el Cron Job en Railway a{" "}
            <span className="font-semibold text-ink">/api/cron/whatsapp-bot</span> (Bearer) o usa el botón manual en
            WhatsApp.
          </li>
        )}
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
      </ol>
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