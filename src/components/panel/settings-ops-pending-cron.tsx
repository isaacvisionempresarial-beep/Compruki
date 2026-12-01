export function SettingsOpsPendingCron({ cronSecret }: { cronSecret: boolean }) {
  if (!cronSecret) {
    return (
      <li>
        Railway → variable <span className="font-semibold text-ink">CRON_SECRET</span> + Cron Job a{" "}
        <span className="font-semibold text-ink">/api/cron/whatsapp-bot</span> cada 10–15 min.
      </li>
    );
  }
  return (
    <li>
      Si ya hay secreto: crea el Cron Job en Railway a{" "}
      <span className="font-semibold text-ink">/api/cron/whatsapp-bot</span> (Bearer) o usa el botón manual en
      WhatsApp.
    </li>
  );
}
