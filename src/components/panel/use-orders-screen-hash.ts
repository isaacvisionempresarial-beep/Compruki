"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { focusOrderFromHash } from "@/components/panel/use-orders-screen-hash-focus";

export function useOrdersScreenHashFocus() {
  const router = useRouter();

  useEffect(() => {
    const focusFromHash = () => focusOrderFromHash((href) => router.replace(href));
    focusFromHash();
    window.addEventListener("hashchange", focusFromHash);
    return () => window.removeEventListener("hashchange", focusFromHash);
  }, [router]);
}
