export function dayAfter(isoDay: string) {
  const at = new Date(`${isoDay}T12:00:00.000Z`);
  at.setUTCDate(at.getUTCDate() + 1);
  return at.toISOString().slice(0, 10);
}
