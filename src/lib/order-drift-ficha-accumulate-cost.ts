export function createCostRemember() {
  const costBuckets = new Map<string, { label: string; current: number; stored: number[] }>();
  const remember = (key: string, label: string, currentValue: number | null, stored: number | undefined) => {
    if (currentValue === null || typeof stored !== "number" || stored === currentValue) return false;
    const field = costBuckets.get(key) ?? { label, current: currentValue, stored: [] };
    if (!field.stored.includes(stored)) field.stored.push(stored);
    costBuckets.set(key, field);
    return true;
  };
  return { costBuckets, remember };
}
