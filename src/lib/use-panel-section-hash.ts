"use client";

import { usePathname } from "next/navigation";
import { useEffect, useMemo } from "react";
import { scrollToSectionHash } from "@/lib/use-panel-section-hash-scroll";

/** Tras navegar a /ruta#seccion (o cambiar el hash), hace scroll al id permitido. No toca el foco de #contenido (useRouteFocus). */
export function usePanelSectionHash(ids: readonly string[]) {
  const pathname = usePathname();
  const allowed = useMemo(() => new Set(ids), [ids]);

  useEffect(() => {
    const scrollToHash = () => scrollToSectionHash(allowed);

    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, [pathname, allowed]);
}
