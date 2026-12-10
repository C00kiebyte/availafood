import type { Recipe } from "../../types/recipe";
import { mainRecipes } from "./main";
import { snackRecipes } from "./snacks";
import { sideRecipes } from "./sides";
import { dessertRecipes } from "./desserts";
import { breakfastRecipes } from "./breakfast";
import { soupRecipes } from "./soups";

export const recipes: Recipe[] = [
  ...mainRecipes,
  ...snackRecipes,
  ...sideRecipes,
  ...dessertRecipes,
  ...breakfastRecipes,
  ...soupRecipes,
];
