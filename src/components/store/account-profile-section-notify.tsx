"use client";

export function AccountProfileSectionNotify({
  notifyMail,
  setNotifyMail,
}: {
  notifyMail: boolean;
  setNotifyMail: (value: boolean) => void;
}) {
  return (
    <label className="flex items-start gap-2 rounded-[10px] border border-line bg-canvas px-3 py-2.5 text-sm">
      <input
        type="checkbox"
        name="emailOrderUpdates"
        checked={notifyMail}
        onChange={(event) => setNotifyMail(event.target.checked)}
        className="mt-0.5"
      />
      <span>Avisarme por correo cuando cambie el estado del pedido.</span>
    </label>
  );
}
