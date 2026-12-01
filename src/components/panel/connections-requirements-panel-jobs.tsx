import type { DropiQueuedJob } from "@/lib/dropi-provider";

export function ConnectionsRequirementsPanelJobs({ jobs }: { jobs: DropiQueuedJob[] }) {
  if (jobs.length === 0) return null;
  return (
    <ul className="mt-2 space-y-1 text-xs leading-5 text-muted">
      {jobs.slice(0, 5).map((job) => (
        <li key={job.orderId}>
          <span className="font-semibold text-ink">{job.orderNumber}</span> · {job.detail}
        </li>
      ))}
    </ul>
  );
}
