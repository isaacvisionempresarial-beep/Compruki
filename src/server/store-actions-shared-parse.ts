import { campaignSkusInOrder } from "@/lib/campaign";

export function campaignSkusFrom(value: FormDataEntryValue | null) {
  try {
    const parsed = JSON.parse(String(value ?? "[]")) as unknown;
    return Array.isArray(parsed) ? campaignSkusInOrder(parsed.map((sku) => ({ sku: String(sku ?? "") })), parsed.map((sku) => String(sku ?? ""))) : [];
  } catch { return []; }
}

export function lineEditsFrom(value: FormDataEntryValue | null) {
  try {
    const parsed = JSON.parse(String(value ?? "")) as unknown; if (!Array.isArray(parsed)) return null;
    return parsed.map((line: { sku?: unknown; variant?: unknown; nextVariant?: unknown; quantity?: unknown }) => ({
      sku: String(line.sku ?? ""), variant: String(line.variant ?? ""), ...(typeof line.nextVariant === "string" ? { nextVariant: line.nextVariant } : {}), quantity: Number(line.quantity) }));
  } catch { return null; }
}
