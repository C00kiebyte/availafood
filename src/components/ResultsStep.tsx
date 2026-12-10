import { ArrowLeft, ArrowRight, Clock3, Sparkles, UsersRound } from "lucide-react";
import type { Category, RecipeMatch } from "../types/recipe";

type ResultsStepProps = {
  category: Category;
  recipes: RecipeMatch[];
  servings: number;
  onSelectRecipe: (recipeId: string) => void;
  onChangeIngredients: () => void;
};

export function ResultsStep({
  category,
  recipes,
  servings,
  onSelectRecipe,
  onChangeIngredients,
}: ResultsStepProps) {
  const hasMatches = recipes.some(
    ({ matchedIngredients }) => matchedIngredients.length > 0,
  );

  return (
    <section className="flow-content results-screen">
      <div className="results-heading">
        <div>
          <span className="section-kicker">A FEW IDEAS FOR YOU</span>
          <h1>Your {category.name.toLowerCase()}, sorted.</h1>
          <p>
            {hasMatches
              ? "A little inspiration, starting with what you already have."
              : "A few easy ideas to make your ingredients go further."}
          </p>
        </div>
        <div className="results-count">
          {recipes.length}
          <span>good ideas</span>
        </div>
      </div>
      <div className="recipe-grid">
        {recipes.map(({ recipe, matchedIngredients }, index) => (
          <article
            className="recipe-card"
            key={recipe.id}
            style={{ animationDelay: `${index * 70}ms` }}
          >
            <div className="recipe-card-image">
              <img alt={recipe.imageAlt} loading="lazy" src={recipe.image} />
              <span className="recipe-time">
                <Clock3 size={13} /> {recipe.minutes} min
              </span>
              {index === 0 && matchedIngredients.length > 0 && (
                <span className="best-match">
                  <Sparkles size={12} /> Best match
                </span>
              )}
            </div>
            <div className="recipe-card-body">
              <div className="match-line">
                {matchedIngredients.length > 0 ? (
                  <>
                    <span className="match-dot" /> Uses{" "}
                    {matchedIngredients.length} you have
                  </>
                ) : (
                  <>
                    <span className="match-dot match-dot-muted" /> An easy
                    pantry idea
                  </>
                )}
              </div>
              <h2>{recipe.name}</h2>
              <p>{recipe.description}</p>
              <div className="recipe-card-footer">
                <span>
                  <UsersRound size={14} /> Serves {servings}
                </span>
                <button
                  onClick={() => onSelectRecipe(recipe.id)}
                  type="button"
                >
                  Make this <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
      <button
        className="text-button change-pantry"
        onClick={onChangeIngredients}
        type="button"
      >
        <ArrowLeft size={14} /> Change ingredients
      </button>
    </section>
  );
}
