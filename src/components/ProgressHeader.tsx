import { ArrowLeft, X } from "lucide-react";

const steps = [
  "Pick a dish",
  "Your ingredients",
  "Find a recipe",
  "Let’s cook",
];

type ProgressHeaderProps = {
  step: number;
  onBack: () => void;
  onExit: () => void;
};

export function ProgressHeader({
  step,
  onBack,
  onExit,
}: ProgressHeaderProps) {
  return (
    <div className="flow-topline">
      <button className="back-button" onClick={onBack} type="button">
        <ArrowLeft size={16} /> Back
      </button>
      <div className="progress-wrap" aria-label={`Step ${step} of 4`}>
        <div className="progress-track">
          {steps.map((label, index) => (
            <span
              aria-current={index + 1 === step ? "step" : undefined}
              className={`progress-step ${index + 1 <= step ? "is-complete" : ""}`}
              key={label}
            />
          ))}
        </div>
        <span className="progress-label">
          STEP {String(step).padStart(2, "0")} <i>OF 04</i>
        </span>
      </div>
      <button className="text-button flow-exit" onClick={onExit} type="button">
        <X size={15} /> Exit
      </button>
    </div>
  );
}
