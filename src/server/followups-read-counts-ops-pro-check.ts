import { missingCrmProColumn } from "@/server/followups-core";

type CountResult = { error: { message: string } | null };

export function anyMissingCrmProColumn(
  results: Array<CountResult>,
): boolean {
  return results.some((result) => result.error && missingCrmProColumn(result.error.message));
}
