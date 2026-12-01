"use client";

import { useEffect, useState } from "react";

export function useInboxNowTick() {
  const [nowTick, setNowTick] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNowTick(Date.now()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  return nowTick;
}
