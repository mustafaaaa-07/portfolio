export function ProjectStatus({ status }: { status: string }) {
  const normalized = status.toLowerCase().replaceAll(" ", "-");
  const marker = normalized === "completed" ? "✓" : "•••";

  return (
    <span className={`status-indicator status-indicator--${normalized}`}>
      <span aria-hidden="true" />
      {status} <b aria-hidden="true">{marker}</b>
    </span>
  );
}
