"use client";

import Link from "next/link";
import type { InboxThreadHeaderToolbarProps } from "@/components/panel/inbox-thread-header-toolbar-props";

type Props = Pick<InboxThreadHeaderToolbarProps, "active" | "phoneKey">;

export function InboxThreadHeaderToolbarLinks({ active, phoneKey }: Props) {
  return (
    <div className="ml-auto flex shrink-0 items-center gap-2 pl-1">
      <Link
        href={`/panel/pedidos?q=${encodeURIComponent(phoneKey)}`}
        className="text-[11px] font-semibold text-accent-strong hover:underline"
        title="Ver pedidos de este celular"
      >
        Pedidos
      </Link>
      <Link
        href={`/panel/clientes?q=${encodeURIComponent(active.phone)}#contactos`}
        className="text-[11px] font-semibold text-accent-strong hover:underline"
        title="Ver contacto en CRM"
      >
        CRM
      </Link>
    </div>
  );
}