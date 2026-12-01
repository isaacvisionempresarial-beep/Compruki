import { phonesMatchLast10 } from "@/lib/crm-contacts";

export function matchesCustomersPanelQuery(
  phone: string,
  name: string,
  panelQuery: string,
  panelDigits: string,
) {
  if (!panelQuery) return true;
  const hay = `${name} ${phone}`.toLocaleLowerCase("es");
  if (hay.includes(panelQuery)) return true;
  if (phonesMatchLast10(phone, panelQuery)) return true;
  if (panelDigits && phone.replace(/\D/g, "").includes(panelDigits)) return true;
  return false;
}