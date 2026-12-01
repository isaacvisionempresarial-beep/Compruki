import { labelCap } from "@/components/panel/whatsapp-screen-shared";

export function WhatsAppWebhookPanelInfo() {
  return (
    <div className="min-w-0">
      <p className={labelCap}>Webhook</p>
      <h2 id="wa-webhook" className="mt-0.5 text-sm font-semibold">URL Meta Developer</h2>
      <p className="mt-0.5 text-[11px] leading-4 text-muted">
        Verify = <code className="text-ink">META_WA_VERIFY_TOKEN</code> · fields{" "}<code className="text-ink">messages</code>
      </p>
    </div>
  );
}
