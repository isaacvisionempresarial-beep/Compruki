import {
  calculateMargin,
  comparePriceScenarios,
  getOrderFinancials,
} from "@/server/agent-tools-margin";

export async function getAnalystToolkit() {
  const [margins, scenarios, orders] = await Promise.all([
    calculateMargin(),
    comparePriceScenarios(),
    getOrderFinancials(),
  ]);
  return { margins, scenarios, orders };
}