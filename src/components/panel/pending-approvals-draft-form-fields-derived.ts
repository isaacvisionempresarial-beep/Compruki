export function pendingApprovalsDraftFormFieldClasses(canApproveCatalog: boolean) {
  const bg = canApproveCatalog ? "bg-card" : "bg-subtle";
  return {
    input: `h-10 w-full rounded-[10px] border border-line px-3 text-sm focus:border-accent focus:outline-none ${bg}`,
    area: `w-full rounded-[10px] border border-line px-3 py-2 text-sm focus:border-accent focus:outline-none ${bg}`,
  };
}