"use client";

export function CatalogSkuCostApplyButton({
  title,
  disabled,
  pending,
  label,
  onClick,
}: {
  title: string;
  disabled: boolean;
  pending: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      title={title}
      disabled={disabled}
      className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold ${
        pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
      }`}
      onClick={onClick}
    >
      {pending ? "…" : label}
    </button>
  );
}
