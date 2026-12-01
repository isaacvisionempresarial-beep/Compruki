"use client";

import { useState } from "react";
import { type Period } from "@/lib/demo-data";
import { type CloseBasis } from "@/lib/store-order";

export function useProfitabilityScreenControls() {
  const [storePeriod, setStorePeriod] = useState<Period>("7d");
  const [basis, setBasis] = useState<CloseBasis>("creados");
  return { storePeriod, setStorePeriod, basis, setBasis };
}
