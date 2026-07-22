export function EvidencePlaceholder({
  label,
  description,
}: {
  label: string;
  description: string;
}) {
  return (
    <div className="evidence-placeholder" role="img" aria-label={`${label}. ${description}`}>
      <div className="evidence-placeholder__plot" aria-hidden="true">
        <i /><i /><i /><i /><i />
      </div>
      <div>
        <span className="technical-label">{label}</span>
        <p>{description}</p>
      </div>
    </div>
  );
}
