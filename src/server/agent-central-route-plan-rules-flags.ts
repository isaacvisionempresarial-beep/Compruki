/** Banderas de operación (Inbox, CRM, pedidos, preguntas) por palabras clave. */
export function routeIntentFlags(lower: string, hasOrderNumber: boolean) {
  const wantsInbox = /\b(inbox|chat|conversa|whatsapp|mensaje|bot\b|ag-?11|retoma|handoff)\b/i.test(lower);
  const wantsCrm = /\b(cliente|crm|seguimiento|pipeline|ag-?07|follow.?up)\b/i.test(lower);
  const wantsOrders = /\b(pedido|preparar|paquete|despacho|entrega|ag-?06)\b/i.test(lower) || hasOrderNumber;
  const wantsQuestions = /\b(pregunta|duda|asesor|ag-?05|anotar.*(ficha|respuesta))\b/i.test(lower);
  return { wantsInbox, wantsCrm, wantsOrders, wantsQuestions, opsOnly: wantsInbox || wantsCrm || wantsOrders || wantsQuestions };
}
