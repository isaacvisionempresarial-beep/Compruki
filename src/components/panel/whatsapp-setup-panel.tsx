import { card, labelCap } from "@/components/panel/whatsapp-screen-shared";

export function WhatsAppSetupPanel() {
  return (
    <section className={card} aria-labelledby="wa-alta">
      <p className={labelCap}>Alta Meta</p>
      <h2 id="wa-alta" className="mt-0.5 text-sm font-semibold">
        Número nuevo
      </h2>
      <ol className="mt-1.5 list-decimal space-y-1 pl-4 text-[11px] leading-4 text-muted">
        <li>App Compruki + WhatsApp Business con el número.</li>
        <li>System user con Control total en WABA y cuenta de mensajería.</li>
        <li>
          Token con <code className="text-ink">whatsapp_business_messaging</code> y{" "}
          <code className="text-ink">whatsapp_business_management</code>.
        </li>
        <li>Railway: TOKEN, PHONE_ID, WABA, VERIFY, APP_SECRET (+ APP_ID).</li>
        <li>Webhook = URL de arriba · Verificar · prueba en Inbox.</li>
      </ol>
    </section>
  );
}