export type CategoryId =
  | "main"
  | "snack"
  | "side"
  | "dessert"
  | "breakfast"
  | "soup";

export type Category = {
  id: CategoryId;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type RecipeIngredient = {
  name: string;
  quantity: number;
  unit: string;
};

export type Recipe = {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  image: string;
  imageAlt: string;
  minutes: number;
  baseServings: number;
  ingredients: RecipeIngredient[];
  steps: string[];
  tip: string;
};

export type RecipeMatch = {
  recipe: Recipe;
  matchedIngredients: string[];
};
