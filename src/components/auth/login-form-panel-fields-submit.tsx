export function LoginFormPanelFieldsSubmit({ pending }: { pending: boolean }) {
  return (
    <button
      type="submit"
      title="Entrar no cobra ni cambia pedidos."
      className={`mt-2 inline-flex h-11 w-full items-center justify-center rounded-[12px] bg-primary text-sm font-semibold text-on-dark transition-colors hover:bg-primary-soft active:bg-primary-dark ${
        pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed disabled:opacity-55"
      }`}
      disabled={pending}
    >
      {pending ? "Entrando…" : "Entrar al panel"}
    </button>
  );
}
