import Link from "next/link";
import { orderFocusHref } from "@/lib/store-order";

export function SummaryCardNumbers({ numbers }: { numbers: string[] }) {
  if (numbers.length === 0) return null;
  return (
    <dd><ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
      {numbers.map((number) => <li key={number}><Link href={orderFocusHref(number)} className="text-sm font-semibold text-accent-strong">{number}</Link></li>)}
    </ul></dd>
  );
}
