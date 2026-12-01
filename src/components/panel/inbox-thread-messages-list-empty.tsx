export function InboxThreadMessagesListEmpty({
  threadQuery,
  messageCount,
}: {
  threadQuery: string;
  messageCount: number;
}) {
  return (
    <p className="text-xs text-muted">
      {threadQuery.trim()
        ? "Nada coincide en este hilo."
        : messageCount > 0
          ? "Solo hay fallidos ocultos. Muestra fallidos o envía una plantilla."
          : "Sin mensajes. Escribe abajo o manda una plantilla."}
    </p>
  );
}