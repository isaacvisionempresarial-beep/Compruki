"use client";

const reasonTextareaClass =
  "mt-1 min-h-20 w-full rounded-[10px] border border-line bg-card px-3 py-2 text-sm leading-5 font-normal text-ink focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none";

export function OrderPanelNotesReasonField({
  orderId,
  fieldId,
  label,
  help,
  reason,
  setReason,
}: {
  orderId: string;
  fieldId: string;
  label: string;
  help: string;
  reason: string;
  setReason: (value: string) => void;
}) {
  return (
    <label className="text-sm font-semibold" htmlFor={`${fieldId}-${orderId}`}>
      {label}
      <textarea
        id={`${fieldId}-${orderId}`}
        name="customerReason"
        rows={3}
        maxLength={160}
        value={reason}
        onChange={(event) => setReason(event.target.value)}
        className={reasonTextareaClass}
      />
      <span className="mt-1 block font-normal leading-5 text-muted">{help}</span>
    </label>
  );
}