export function InboxScreenToolbarTitle({ roleLabel }: { roleLabel: string }) {
  return (
    <div className="min-w-0">
      <h1 className="text-xl leading-6 font-extrabold tracking-tight">Inbox WhatsApp</h1>
      <p className="text-xs text-muted">Meta · CRM · {roleLabel}</p>
    </div>
  );
}