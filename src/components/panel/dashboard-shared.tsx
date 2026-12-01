import Link from "next/link";
import { orderFocusHref } from "@/lib/store-order";

export type {
  AgentHomeBriefView,
  AgentPendingSummary,
  DashboardOpsCard,
} from "@/components/panel/dashboard-shared-types";
export { buildOpsCards, crmHref } from "@/components/panel/dashboard-ops-cards";

export function OrderListPhrase({ numbers, lead }: { numbers: string[]; lead: "de" | ":" }) {
  if (numbers.length === 0) return null;
  return (
    <>
      {lead === "de" ? " de " : ": "}
      {numbers.map((number, index) => (
        <span key={number}>
          {index === 0 ? "" : index === numbers.length - 1 ? " y " : ", "}
          <Link href={orderFocusHref(number)} className="font-semibold text-accent-strong">
            {number}
          </Link>
        </span>
      ))}
    </>
  );
}