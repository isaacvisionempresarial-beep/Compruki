export function WhatsAppBotPanelSettingsCronHelp() {
  return (
    <div className="rounded-[8px] border border-line bg-canvas px-2 py-1.5 text-[10px] leading-4 text-muted">
      <p className="font-semibold text-ink">Cron Railway (retoma 24h + handoff)</p>
      <ol className="mt-1 list-decimal space-y-0.5 pl-3.5">
        <li>
          Variables: <span className="font-semibold text-ink">CRON_SECRET</span> (o usa{" "}
          <span className="font-semibold text-ink">META_WA_VERIFY_TOKEN</span>).
        </li>
        <li>
          Cron Job → URL <span className="font-semibold text-ink">/api/cron/whatsapp-bot</span> · cada 10–15 min · header{" "}
          <span className="font-semibold text-ink">Authorization: Bearer …</span>
        </li>
        <li>
          Mientras tanto: botón <span className="font-semibold text-ink">Ejecutar retoma / handoff</span>. Cola Inbox:
          filtro <span className="font-semibold text-ink">Bot</span>.
        </li>
      </ol>
    </div>
  );
}