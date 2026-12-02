"use client";

import { useState } from "react";
import { readCampaignSkus } from "@/lib/campaign";

export function useCheckoutScreenKeys() {
  const [idempotencyKey] = useState(() => crypto.randomUUID()), [campaignSkus] = useState(() => readCampaignSkus());
  return { idempotencyKey, campaignSkus };
}
