import type { Recipe } from "../types/recipe";

export const recipeStorageKey = "availafood.recipes.v1";

const categoryIds = new Set<string>([
  "main",
  "snack",
  "side",
  "dessert",
  "breakfast",
  "soup",
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isRecipe(value: unknown): value is Recipe {
  if (!isRecord(value) || typeof value.id !== "string" || !value.id.trim()) return false;
  if (typeof value.name !== "string" || !value.name.trim()) return false;
  if (typeof value.category !== "string" || !categoryIds.has(value.category)) {
    return false;
  }
  if (
    typeof value.description !== "string" ||
    typeof value.image !== "string" ||
    typeof value.imageAlt !== "string" ||
    typeof value.tip !== "string"
  ) {
    return false;
  }
  if (
    typeof value.minutes !== "number" ||
    !Number.isFinite(value.minutes) ||
    value.minutes <= 0 ||
    typeof value.baseServings !== "number" ||
    !Number.isFinite(value.baseServings) ||
    value.baseServings <= 0
  ) {
    return false;
  }
  if (
    !Array.isArray(value.ingredients) ||
    !value.ingredients.every(
      (ingredient) =>
        isRecord(ingredient) &&
        typeof ingredient.name === "string" &&
        ingredient.name.trim().length > 0 &&
        typeof ingredient.quantity === "number" &&
        Number.isFinite(ingredient.quantity) &&
        ingredient.quantity >= 0 &&
        typeof ingredient.unit === "string",
    )
  ) {
    return false;
  }
  return Array.isArray(value.steps) && value.steps.every((step) => typeof step === "string");
}

export function parseRecipeCollection(value: unknown): Recipe[] {
  if (!Array.isArray(value) || !value.every(isRecipe)) {
    throw new Error("The file must contain a valid JSON array of recipes.");
  }

  const ids = new Set<string>();
  for (const recipe of value) {
    if (ids.has(recipe.id)) throw new Error(`The recipe ID "${recipe.id}" appears more than once.`);
    ids.add(recipe.id);
  }
  return value;
}

export function loadSavedRecipes(fallback: Recipe[]) {
  try {
    const saved = localStorage.getItem(recipeStorageKey);
    if (saved === null) return { recipes: fallback, error: null };
    return { recipes: parseRecipeCollection(JSON.parse(saved)), error: null };
  } catch (error) {
    const detail = error instanceof Error ? error.message : "Unknown storage error.";
    return {
      recipes: fallback,
      error: `Could not load saved recipes; showing the built-in collection instead. ${detail}`,
    };
  }
}
