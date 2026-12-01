import type { RoutePlan } from "@/server/agent-central-types";

export function extractSku(intent: string) {
  return intent.toUpperCase().match(/\b[A-Z0-9]+(?:-[A-Z0-9]+)+\b/)?.[0] ?? "";
}

export function extractOrderNumber(intent: string) {
  const match = intent.toUpperCase().match(/\b(?:PED|P|ORD)[- ]?\d{1,8}\b/);
  return match?.[0]?.replace(/\s+/g, "") ?? "";
}

export function scrubRouteFocus(text: string) {
  return text
    .replace(/\bDropi\b/gi, "")
    .replace(/\bOpenAI\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function planHasWork(plan: Pick<
  RoutePlan,
  | "wantsExplore"
  | "wantsMargin"
  | "wantsContent"
  | "wantsInbox"
  | "wantsCrm"
  | "wantsOrders"
  | "wantsQuestions"
>) {
  return (
    plan.wantsExplore ||
    plan.wantsMargin ||
    plan.wantsContent ||
    plan.wantsInbox ||
    plan.wantsCrm ||
    plan.wantsOrders ||
    plan.wantsQuestions
  );
}
