import { useMemo, useState, useEffect, type KeyboardEvent, type FormEvent } from "react";
import "./App.css";
import { CategoryStep } from "./components/CategoryStep";
import { LandingPage } from "./components/LandingPage";
import { PantryStep } from "./components/PantryStep";
import { ProgressHeader } from "./components/ProgressHeader";
import { RecipeManager } from "./components/RecipeManager";
import { RecipeStep } from "./components/RecipeStep";
import { ResultsStep } from "./components/ResultsStep";
import { SiteHeader } from "./components/SiteHeader";
import { categories } from "./data/categories";
import { recipes as defaultRecipes } from "./data/recipes/index";
import type { CategoryId } from "./types/recipe";
import { ingredientsMatch, normaliseIngredient } from "./utils/ingredients";
import { loadSavedRecipes, recipeStorageKey } from "./utils/recipeStorage";
import { rankRecipes } from "./utils/recipe";

type Page = "home" | "flow" | "recipes";
type FlowStep = 1 | 2 | 3 | 4;

function App() {
  const [page, setPage] = useState<Page>("home");
  const [recipeState, setRecipeState] = useState(() => loadSavedRecipes(defaultRecipes));
  const [step, setStep] = useState<FlowStep>(1);
  const [categoryId, setCategoryId] = useState<CategoryId>("main");
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [ingredientInput, setIngredientInput] = useState("");
  const [servings, setServings] = useState(2);
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);

  const selectedCategory = categories.find(({ id }) => id === categoryId) ?? categories[0];
  const { recipes, error: recipeStorageError } = recipeState;
  const selectedRecipe = recipes.find(({ id }) => id === selectedRecipeId) ?? null;

  const suggestions = useMemo(
    () =>
      rankRecipes(
        recipes.filter((recipe) => recipe.category === categoryId),
        ingredients,
      ),
    [categoryId, ingredients, recipes],
  );

  function begin() {
    setPage("flow");
    setStep(1);
    setSelectedRecipeId(null);
  }

  function saveRecipes(nextRecipes: typeof recipes) {
    try {
      localStorage.setItem(recipeStorageKey, JSON.stringify(nextRecipes));
      setRecipeState({ recipes: nextRecipes, error: null });
      return true;
    } catch {
      setRecipeState((current) => ({
        ...current,
        error: "Could not save recipes in this browser. Check available storage and try again.",
      }));
      return false;
    }
  }

  function startOver() {
    setPage("home");
    setStep(1);
    setCategoryId("main");
    setIngredients([]);
    setIngredientInput("");
    setServings(2);
    setSelectedRecipeId(null);
  }

  function addIngredient(value: string) {
    const trimmed = value.trim().replace(/,$/, "");
    if (!trimmed) return;

    console.log("=============================================");
    const isDuplicate = ingredients.some((ingredient) => ingredientsMatch(ingredient, trimmed));
    if (isDuplicate) return;

    setIngredients((current) => [...current, trimmed]);
    setIngredientInput("");
  }

  function handleIngredientKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      addIngredient(ingredientInput);
    } else if (event.key === "Backspace" && !ingredientInput && ingredients.length) {
      setIngredients((current) => current.slice(0, -1));
    }
  }

  function handlePantrySubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    addIngredient(ingredientInput);
    if (ingredients.length || ingredientInput.trim()) setStep(3);
  }

  function goBack() {
    switch (step) {
      case 1:
        setPage("home");
        break;
      case 2:
        setStep(1);
        break;
      case 3:
        setStep(2);
        break;
      case 4:
        setStep(3);
        break;
    }
  }

  function handleSelectRecipe(recipeId: string) {
    setSelectedRecipeId(recipeId);
    setStep(4);
  }

  function changeServings(delta: -1 | 1) {
    setServings((current) => Math.min(12, Math.max(1, current + delta)));
  }

  function removeIngredient(ingredient: string) {
    setIngredients((current) =>
      current.filter((item) => normaliseIngredient(item) !== normaliseIngredient(ingredient)),
    );
  }

  useEffect(() => {
    console.log(ingredients);
  }, [ingredients]);

  return (
    <div className="app-shell">
      <SiteHeader
        isInFlow={page === "flow"}
        isManagingRecipes={page === "recipes"}
        onExitRecipeManager={() => setPage("home")}
        onManageRecipes={() => setPage("recipes")}
        onStartCooking={begin}
        onStartOver={startOver}
      />
      {page === "recipes" ? (
        <RecipeManager
          onSaveRecipes={saveRecipes}
          recipes={recipes}
          storageError={recipeStorageError}
        />
      ) : page === "home" ? (
        <LandingPage onStartCooking={begin} />
      ) : (
        <main className="flow-page">
          <ProgressHeader onBack={goBack} onExit={startOver} step={step} />
          {step === 1 && (
            <CategoryStep
              onNext={() => setStep(2)}
              onSelectCategory={setCategoryId}
              selectedCategory={selectedCategory}
            />
          )}
          {step === 2 && (
            <PantryStep
              ingredientInput={ingredientInput}
              ingredients={ingredients}
              onAddIngredient={addIngredient}
              onChangeServings={changeServings}
              onInputChange={setIngredientInput}
              onInputKeyDown={handleIngredientKeyDown}
              onRemoveIngredient={removeIngredient}
              onSubmit={handlePantrySubmit}
              servings={servings}
            />
          )}
          {step === 3 && (
            <ResultsStep
              category={selectedCategory}
              onChangeIngredients={() => setStep(2)}
              onSelectRecipe={handleSelectRecipe}
              recipes={suggestions}
              servings={servings}
            />
          )}
          {step === 4 && selectedRecipe && (
            <RecipeStep
              onStartOver={startOver}
              pantryIngredients={ingredients}
              recipe={selectedRecipe}
              servings={servings}
            />
          )}
        </main>
      )}
    </div>
  );
}

export default App;
