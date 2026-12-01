import { AUTH_EMAIL_RULE, AUTH_IP_RULE } from "@/lib/public-limits";
import { clientAddress, takePublicAttempt } from "@/server/public-guard";

export async function authAttemptAllowed(email: string) {
  const address = await clientAddress();
  if (!(await takePublicAttempt("auth-ip", address, AUTH_IP_RULE))) return false;
  if (email && !(await takePublicAttempt("auth-email", email, AUTH_EMAIL_RULE))) return false;
  return true;
}
