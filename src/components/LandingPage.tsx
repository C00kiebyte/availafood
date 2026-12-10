import { ArrowRight, Leaf, Sparkles } from "lucide-react";

type LandingPageProps = {
  onStartCooking: () => void;
};

export function LandingPage({ onStartCooking }: LandingPageProps) {
  return (
    <main className="home-page">
      <section className="hero-section">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" /> GOOD FOOD, RIGHT AT HOME
          </div>
          <h1>
            Make something
            <br />
            good from <span>what you have.</span>
          </h1>
          <p className="hero-description">
            Filipino favourites, made with what’s already in your kitchen. Find
            something delicious for the whole family.
          </p>
          <button
            className="primary-button hero-button"
            onClick={onStartCooking}
            type="button"
          >
            Let’s find your recipe <ArrowRight size={17} />
          </button>
          <div className="hero-footnote">
            <span className="tiny-avatars" aria-hidden="true">
              <i>J</i>
              <i>M</i>
              <i>A</i>
            </span>
            <span>No sign-up, just good food.</span>
          </div>
        </div>
        <div className="hero-visual">
          <img
            className="hero-image"
            src="https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1400&q=90"
            alt="A home-cooked rice meal with fresh ingredients"
          />
          <div className="image-label">
            <span className="label-sparkle">✳</span> Lutong bahay, made your way
          </div>
          <div className="hero-note-card">
            <span className="note-icon">
              <Sparkles size={16} />
            </span>
            <span>
              <strong>Tonight’s looking good</strong>
              <small>May ulam ka na.</small>
            </span>
          </div>
          <div className="hero-index">
            01 <span>/</span> 04
          </div>
        </div>
        <div className="hero-deco" aria-hidden="true">
          ✳
        </div>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="how-heading">
          <span className="section-kicker">A SIMPLE LITTLE PLAN</span>
          <h2>From fridge to table in a few steps.</h2>
        </div>
        <div className="how-steps">
          <div className="how-step">
            <span>01</span>
            <strong>Pick a craving</strong>
            <small>Ulam, meryenda, or dessert.</small>
          </div>
          <div className="how-connector" aria-hidden="true" />
          <div className="how-step">
            <span>02</span>
            <strong>Check your kitchen</strong>
            <small>Tell us what you’ve got.</small>
          </div>
          <div className="how-connector" aria-hidden="true" />
          <div className="how-step">
            <span>03</span>
            <strong>Get cooking</strong>
            <small>Find a recipe made for you.</small>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <span>
          Made for Filipino kitchens and the “anong ulam?” moment.
        </span>
        <span className="footer-mark">
          <Leaf size={14} /> Availafood
        </span>
      </footer>
    </main>
  );
}
