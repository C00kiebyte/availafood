import {
  ArrowRight,
  Minus,
  Plus,
  UsersRound,
  X,
} from "lucide-react";
import type { FormEventHandler, KeyboardEventHandler } from "react";

type PantryStepProps = {
  ingredients: string[];
  ingredientInput: string;
  servings: number;
  onInputChange: (value: string) => void;
  onInputKeyDown: KeyboardEventHandler<HTMLInputElement>;
  onAddIngredient: (ingredient: string) => void;
  onRemoveIngredient: (ingredient: string) => void;
  onChangeServings: (delta: -1 | 1) => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
};

export function PantryStep({
  ingredients,
  ingredientInput,
  servings,
  onInputChange,
  onInputKeyDown,
  onAddIngredient,
  onRemoveIngredient,
  onChangeServings,
  onSubmit,
}: PantryStepProps) {
  return (
    <section className="flow-content pantry-screen">
      <div className="step-heading">
        <span className="section-kicker">A QUICK KITCHEN CHECK</span>
        <h1>What have you got?</h1>
        <p>Anything counts — fresh, frozen, or hiding in the cupboard.</p>
      </div>
      <form className="pantry-form" onSubmit={onSubmit}>
        <label className="field-label" htmlFor="ingredient-input">
          YOUR INGREDIENTS
        </label>
        <div className="ingredient-entry">
          <div className="ingredient-chips">
            {ingredients.map((ingredient) => (
              <span className="ingredient-chip" key={ingredient}>
                {ingredient}
                <button
                  aria-label={`Remove ${ingredient}`}
                  onClick={() => onRemoveIngredient(ingredient)}
                  type="button"
                >
                  <X size={13} />
                </button>
              </span>
            ))}
            <input
              autoComplete="off"
              id="ingredient-input"
              onChange={(event) => onInputChange(event.target.value)}
              onKeyDown={onInputKeyDown}
              placeholder={
                ingredients.length
                  ? "Add another..."
                  : "e.g. manok, kamatis, bawang"
              }
              value={ingredientInput}
            />
          </div>
          <span className="input-hint">Press enter or comma to add</span>
        </div>
        <div className="ingredient-suggestions">
          <span>TRY</span>
          {["Itlog", "Kamatis", "Bawang", "Kanin"].map((item) => (
            <button
              className="suggested-ingredient"
              key={item}
              onClick={() => onAddIngredient(item)}
              type="button"
            >
              + {item}
            </button>
          ))}
        </div>
        <div className="servings-card">
          <span className="servings-icon">
            <UsersRound size={19} />
          </span>
          <span className="servings-copy">
            <strong>How many are eating?</strong>
            <small>We’ll size the recipe to fit.</small>
          </span>
          <div className="servings-control">
            <button
              aria-label="Remove one serving"
              disabled={servings <= 1}
              onClick={() => onChangeServings(-1)}
              type="button"
            >
              <Minus size={15} />
            </button>
            <span aria-live="polite">{servings}</span>
            <button
              aria-label="Add one serving"
              disabled={servings >= 12}
              onClick={() => onChangeServings(1)}
              type="button"
            >
              <Plus size={15} />
            </button>
          </div>
        </div>
        <div className="flow-actions">
          <span className="selection-note">
            <span className="selection-dot" />
            {ingredients.length}{" "}
            {ingredients.length === 1 ? "ingredient" : "ingredients"} added
          </span>
          <button
            className="primary-button"
            disabled={!ingredients.length && !ingredientInput.trim()}
            type="submit"
          >
            Find my recipes <ArrowRight size={17} />
          </button>
        </div>
      </form>
    </section>
  );
}
