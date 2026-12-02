import { conditionsToolsNote } from "@/app/tienda/condiciones/condiciones-content";
import { ConditionsSummaryLinks } from "@/app/tienda/condiciones/condiciones-summary-links";
export function ConditionsSummaryNav() {
  return (
    <>
      <ConditionsSummaryLinks />
      <p className="mt-2 text-xs leading-5 text-muted">{conditionsToolsNote}</p>
    </>
  );
}
