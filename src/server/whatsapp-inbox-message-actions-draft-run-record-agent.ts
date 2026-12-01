export async function recordInboxDraftRun(
  access: { user: { id: string }; actorName: string },
  phone: string,
  draft: { via: string; text: string; costEstimateCop: number },
) {
  const { recordAgentRun } = await import("@/server/agent-runs");
  await recordAgentRun({
    agentId: "AG-07",
    status: "succeeded",
    costEstimateCop: draft.costEstimateCop,
    summary: [
      `Inbox borrador (${draft.via})`,
      phone.slice(-4),
      draft.text.slice(0, 100),
      "no se envió",
    ].join(" · "),
    createdBy: access.user.id,
    actorName: access.actorName,
  });
}
