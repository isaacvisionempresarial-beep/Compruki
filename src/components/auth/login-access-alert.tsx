import { signOut } from "@/server/auth";

export function LoginAccessAlert({ message, actionLabel }: { message: string; actionLabel: string }) {
  return (
    <div className="mt-4 space-y-2">
      <p role="alert" className="rounded-[10px] bg-danger-tint px-3 py-2 text-sm font-medium text-danger">
        {message}
      </p>
      <form action={signOut}>
        <button
          type="submit"
          title="Cerrarla no cobra ni cambia pedidos."
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
        >
          {actionLabel}
        </button>
      </form>
    </div>
  );
}