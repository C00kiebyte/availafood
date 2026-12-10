import type { Recipe, RecipeMatch } from "../types/recipe";
import { pantryHasIngredient } from "./ingredients";

export function formatQuantity(quantity: number) {
  if (Number.isInteger(quantity)) return String(quantity);
  return quantity.toFixed(1).replace(/\.0$/, "");
}

export function scaledIngredients(recipe: Recipe, servings: number) {
  return recipe.ingredients.map((ingredient) => ({
    ...ingredient,
    quantity: (ingredient.quantity * servings) / recipe.baseServings,
  }));
}

export function rankRecipes(
  recipes: readonly Recipe[],
  pantry: readonly string[],
): RecipeMatch[] {
  return recipes
    .map((recipe) => ({
      recipe,
      matchedIngredients: recipe.ingredients
        .filter(({ name }) => pantryHasIngredient(pantry, name))
        .map(({ name }) => name),
    }))
    .sort(
      (first, second) =>
        second.matchedIngredients.length - first.matchedIngredients.length ||
        first.recipe.minutes - second.recipe.minutes,
    );
}
