import { MONTHS } from "@/lib/format-months";

export function formatCop(value: number) {
  const rounded = Math.round(value);
  const amount = Math.abs(rounded).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${rounded < 0 ? "-" : ""}$${amount}`;
}

export function formatDay(iso: string) {
  const [, month, day] = iso.split("-");
  return `${Number(day)} ${MONTHS[Number(month) - 1]}`;
}

export { formatRelativeShort } from "@/lib/format-relative";
export { formatWindowLeft } from "@/lib/format-window";
