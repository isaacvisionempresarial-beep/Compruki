"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";

/** Enlaces del menú del panel: siempre misma pestaña (salvo Ctrl/Cmd+clic). */
export function PanelMenuLink({
  href,
  title,
  className,
  children,
  onCloseMenu,
  "aria-current": ariaCurrent,
  "aria-label": ariaLabel,
}: {
  href: string;
  title?: string;
  className?: string;
  children: ReactNode;
  onCloseMenu?: () => void;
  "aria-current"?: "page" | undefined;
  "aria-label"?: string;
}) {
  const router = useRouter();

  function go(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented) return;
    if (event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onCloseMenu?.();
    router.push(href);
  }

  return (
    <Link
      href={href}
      target="_self"
      title={title}
      aria-current={ariaCurrent}
      aria-label={ariaLabel}
      className={className}
      onClick={go}
    >
      {children}
    </Link>
  );
}