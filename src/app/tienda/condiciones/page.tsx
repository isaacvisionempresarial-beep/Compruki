import { conditionsMetadata } from "@/app/tienda/condiciones/page-metadata";
import { ConditionsDetail } from "@/app/tienda/condiciones/condiciones-detail";
import { ConditionsHero } from "@/app/tienda/condiciones/condiciones-hero";
import { ConditionsSummary } from "@/app/tienda/condiciones/condiciones-summary";
export const metadata = conditionsMetadata;
export default function ConditionsPage() {
  return (
    <div>
      <ConditionsHero /><ConditionsSummary /><ConditionsDetail />
    </div>
  );
}
