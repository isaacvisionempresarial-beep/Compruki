export function buildWebhookConnectionDetail(input: {
  inbound: number;
  statuses: number;
  templateEvents: number;
  templateNotes: string[];
}) {
  const receivedSomething = input.inbound > 0 || input.statuses > 0 || input.templateEvents > 0;
  return {
    receivedSomething,
    detail: [
      receivedSomething
        ? `Webhook OK · entrantes ${input.inbound} · estados ${input.statuses}${
            input.templateEvents ? ` · plantillas ${input.templateEvents}` : ""
          }`
        : "Webhook recibido sin mensajes/estados",
      ...input.templateNotes.slice(0, 3),
      new Date().toISOString(),
    ]
      .filter(Boolean)
      .join(" · "),
  };
}
