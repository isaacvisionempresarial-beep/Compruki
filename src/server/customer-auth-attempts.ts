import { AUTH_EMAIL_RULE, AUTH_IP_RULE } from "@/lib/public-limits";
import { clientAddress, takePublicAttempt } from "@/server/public-guard";
export async function takeCustomerAuthAttempts(email: string) {
  const address = await clientAddress();
  if (!(await takePublicAttempt("cust-auth-ip", address, AUTH_IP_RULE))) return false;
  return !email || (await takePublicAttempt("cust-auth-email", email, AUTH_EMAIL_RULE));
}
