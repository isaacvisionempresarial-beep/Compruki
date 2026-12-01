"use client";

import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";
import { cx } from "@/lib/cx";

export function StoreShellNavLink({
  href,
  title,
  active,
  icon,
  label,
  ariaLabel,
}: {
  href: string;
  title: string;
  active: boolean;
  icon: IconName;
  label: string;
  ariaLabel?: string;
}) {
  return (
    <Link
      href={href}
      target="_self"
      title={title}
      aria-current={active ? "page" : undefined}
      aria-label={ariaLabel}
      className={cx(
        "flex h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors sm:flex-row sm:gap-2 sm:text-sm",
        active ? "store-nav-active" : "text-muted",
      )}
    >
      <Icon name={icon} className="h-5 w-5" aria-hidden="true" />
      {label}
    </Link>
  );
}
