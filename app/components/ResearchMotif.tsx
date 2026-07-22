type ResearchMotifProps = {
  variant: "rotor" | "permeance";
};

export function ResearchMotif({ variant }: ResearchMotifProps) {
  if (variant === "rotor") {
    return (
      <div className="research-motif research-motif--rotor" aria-hidden="true">
        <span className="research-motif__axis research-motif__axis--x" />
        <span className="research-motif__axis research-motif__axis--y" />
        <span className="research-motif__rotor-ring research-motif__rotor-ring--outer" />
        <span className="research-motif__rotor-ring research-motif__rotor-ring--inner" />
        <div className="research-motif__rotor-wheel">
          {Array.from({ length: 8 }, (_, index) => <span key={`rotor-blade-${index + 1}`} />)}
          <i />
        </div>
        <span className="research-motif__flow research-motif__flow--1"><i /></span>
        <span className="research-motif__flow research-motif__flow--2"><i /></span>
      </div>
    );
  }

  return (
    <div className="research-motif research-motif--permeance" aria-hidden="true">
      <span className="research-motif__axis research-motif__axis--x" />
      <span className="research-motif__axis research-motif__axis--y" />
      <div className="research-motif__membrane">
        <span />
        <span />
        <span />
      </div>
      <span className="research-motif__pressure research-motif__pressure--left" />
      <span className="research-motif__pressure research-motif__pressure--right" />
      {Array.from({ length: 6 }, (_, index) => (
        <i className={`research-motif__particle research-motif__particle--${index + 1}`} key={`permeance-particle-${index + 1}`} />
      ))}
    </div>
  );
}
