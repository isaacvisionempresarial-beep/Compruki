const STORAGE_KEY = "store_campaign";

export function rememberCampaignSku(sku: string) {
  const current = readCampaignSkus();
  if (current.includes(sku)) return;
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify([...current, sku]));
}

export function readCampaignSkus() {
  try {
    const parsed = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "[]") as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === "string" && /^[A-Z0-9-]{3,32}$/.test(item));
  } catch { return []; }
}
