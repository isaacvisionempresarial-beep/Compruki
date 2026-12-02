import { setVapidDetails } from "web-push";
import { pushVapidConfigured, pushVapidPrivateKey, pushVapidPublicKey, pushVapidSubject } from "@/server/push/env";

export function ensureVapid() {
  if (!pushVapidConfigured()) return false;
  setVapidDetails(pushVapidSubject(), pushVapidPublicKey(), pushVapidPrivateKey());
  return true;
}
