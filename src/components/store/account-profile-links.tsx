"use client";

import Link from "next/link";
import { customerSignOutAction } from "@/server/customer-auth-actions";

export function AccountProfileLinks() {
  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line pt-3 text-sm">
      <form action={customerSignOutAction}>
        <button type="submit" className="font-semibold text-muted underline-offset-2 hover:underline">
          Cerrar sesión
        </button>
      </form>
      <Link href="/tienda/carrito" className="font-semibold text-accent-strong underline-offset-2 hover:underline">
        Carrito
      </Link>
      <Link href="/tienda/pagar" className="font-semibold underline-offset-2 hover:underline">
        Ir a pagar
      </Link>
      <Link href="/tienda/privacidad" className="font-semibold underline-offset-2 hover:underline">
        Privacidad
      </Link>
    </div>
  );
}
