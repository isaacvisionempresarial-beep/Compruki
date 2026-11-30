export async function closeSheetCopyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(area);
      return ok;
    } catch {
      return false;
    }
  }
}

export function CloseSheetMetric({
  label,
  amount,
  count,
  numbers,
  hint,
}: {
  label: string;
  amount: string;
  count?: string;
  numbers?: string[];
  hint: string;
}) {
  return (
    <li className="rounded-[12px] border border-line bg-canvas px-3 py-2.5">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">{label}</p>
      <p className="mt-1 text-base font-extrabold tabular-nums">{amount}</p>
      {count ? <p className="mt-0.5 text-xs font-semibold text-muted">{count}</p> : null}
      {numbers && numbers.length > 0 ? (
        <p className="mt-1 break-words text-xs leading-4 text-muted">{numbers.join(", ")}</p>
      ) : null}
      <p className="mt-1.5 text-[11px] leading-4 text-muted">{hint}</p>
    </li>
  );
}

export function closeSheetOrderCountLabel(count: number) {
  return count === 1 ? "1 pedido" : `${count} pedidos`;
}