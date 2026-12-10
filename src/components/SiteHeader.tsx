import { ArrowRight, Leaf, RotateCcw } from "lucide-react";

type SiteHeaderProps = {
  isInFlow: boolean;
  onStartOver: () => void;
  onStartCooking: () => void;
};

export function SiteHeader({
  isInFlow,
  onStartOver,
  onStartCooking,
}: SiteHeaderProps) {
  return (
    <header className="site-header">
      <button
        aria-label="Availafood home"
        className="wordmark"
        onClick={onStartOver}
        type="button"
      >
        <span className="wordmark-icon">
          <Leaf size={17} strokeWidth={2.2} />
        </span>
        <span>
          Availa<span className="wordmark-light">food</span>
        </span>
      </button>
      <div className="header-right">
        <span className="header-note">Lutong Pinoy, made easy</span>
        {isInFlow ? (
          <button
            className="text-button header-start-over"
            onClick={onStartOver}
            type="button"
          >
            <RotateCcw size={14} />
            Start over
          </button>
        ) : (
          <button
            className="header-cta"
            onClick={onStartCooking}
            type="button"
          >
            Find a recipe <ArrowRight size={15} />
          </button>
        )}
      </div>
    </header>
  );
}
