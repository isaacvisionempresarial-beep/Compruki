import { REFERENCE_DATE } from "@/lib/demo-data-constants";

export function daysBeforeReference(iso: string) {
  const reference = Date.parse(`${REFERENCE_DATE}T00:00:00-05:00`);
  const current = Date.parse(`${iso}T00:00:00-05:00`);
  return Math.round((reference - current) / 86_400_000); }

export function relativeDay(iso: string) {
  const days = daysBeforeReference(iso);
  return days === 0 ? "Hoy" : days === 1 ? "Ayer" : `Hace ${days} días`;
}
