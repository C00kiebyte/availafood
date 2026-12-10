import { Check, ChefHat, Clock3, RotateCcw, Sparkles, UsersRound } from "lucide-react";
import type { Recipe } from "../types/recipe";
import { pantryHasIngredient } from "../utils/ingredients";
import { formatQuantity, scaledIngredients } from "../utils/recipe";

type RecipeStepProps = {
  recipe: Recipe;
  servings: number;
  pantryIngredients: string[];
  onStartOver: () => void;
};

export function RecipeStep({
  recipe,
  servings,
  pantryIngredients,
  onStartOver,
}: RecipeStepProps) {
  return (
    <section className="flow-content recipe-screen">
      <div className="recipe-detail-heading">
        <div>
          <span className="section-kicker">YOUR RECIPE, READY TO GO</span>
          <h1>{recipe.name}</h1>
          <p>{recipe.description}</p>
          <div className="recipe-meta">
            <span>
              <Clock3 size={15} /> {recipe.minutes} minutes
            </span>
            <span>
              <UsersRound size={15} /> Serves {servings}
            </span>
            <span>
              <ChefHat size={15} /> Easy does it
            </span>
          </div>
        </div>
        <img alt={recipe.imageAlt} src={recipe.image} />
      </div>
      <div className="recipe-detail-grid">
        <aside className="recipe-ingredients">
          <div className="detail-section-title">
            <span className="section-kicker">GET EVERYTHING READY</span>
            <h2>What you’ll need</h2>
            <p>
              Amounts for {servings} {servings === 1 ? "person" : "people"}.
            </p>
          </div>
          <ul>
            {scaledIngredients(recipe, servings).map(
              ({ name, quantity, unit }) => {
                const isAvailable = pantryHasIngredient(pantryIngredients, name);

                return (
                  <li key={name}>
                    <span
                      aria-label={
                        isAvailable
                          ? "In your kitchen"
                          : "Not in your kitchen"
                      }
                      className={`ingredient-bullet ${isAvailable ? "is-available" : "is-missing"}`}
                    >
                      {isAvailable && <Check size={11} />}
                    </span>
                    <span>{name}</span>
                    <span className="ingredient-amount">
                      {formatQuantity(quantity)} {unit}
                    </span>
                    <span
                      className={`ingredient-status ${isAvailable ? "is-available" : "is-missing"}`}
                    >
                      {isAvailable ? "Have it" : "Need it"}
                    </span>
                  </li>
                );
              },
            )}
          </ul>
          <div className="cook-tip">
            <Sparkles size={16} />
            <p>
              <strong>A little tip</strong>
              {recipe.tip}
            </p>
          </div>
        </aside>
        <div className="recipe-method">
          <div className="detail-section-title">
            <span className="section-kicker">TAKE IT STEP BY STEP</span>
            <h2>Let’s make it.</h2>
            <p>No rush. You’ve got this.</p>
          </div>
          <ol>
            {recipe.steps.map((instruction, index) => (
              <li key={instruction}>
                <span className="instruction-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p>{instruction}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="finish-row">
        <span>
          <span className="finish-dot" /> You’re all set. Happy cooking!
        </span>
        <button className="primary-button" onClick={onStartOver} type="button">
          Find another recipe <RotateCcw size={15} />
        </button>
      </div>
    </section>
  );
}
