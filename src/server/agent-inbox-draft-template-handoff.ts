/** Texto cuando la conversación ya está con un asesor (handoff/escalada). */
export function handoffReplyText(greet: string, snippet: string | undefined) {
  return snippet
    ? `${greet} Ya te atiende un asesor. Sobre «${snippet}»: ¿me confirmas ciudad y qué necesitas para avanzar?`
    : `${greet} Ya te atiende un asesor. ¿En qué te ayudamos para continuar?`;
}
