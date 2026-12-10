import type { Recipe } from "../../types/recipe";

export const dessertRecipes: Recipe[] = [
  {
    id: "mango-float",
    name: "Mango float",
    category: "dessert",
    description: "Layers of ripe mango, grahams, and cream—no oven needed.",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "A chilled, creamy dessert",
    minutes: 20,
    baseServings: 2,
    ingredients: [
      { name: "Ripe mangoes", quantity: 2, unit: "" },
      { name: "Graham crackers", quantity: 12, unit: "" },
      { name: "All-purpose cream", quantity: 250, unit: "ml" },
      { name: "Condensed milk", quantity: 100, unit: "ml" },
    ],
    steps: [
      "Chill the cream, then whip until thick. Fold in the condensed milk.",
      "Spread a thin layer of cream mixture in a small dish. Add graham crackers, then another layer of cream.",
      "Add sliced mango and repeat the layers, finishing with cream and crushed grahams.",
      "Cover and chill for at least 4 hours, or overnight, until set. Slice and serve cold.",
    ],
    tip: "For the best texture, chill overnight and use ripe, sweet mangoes.",
  },

  {
    id: "turon",
    name: "Turon",
    category: "dessert",
    description: "Crispy banana and jackfruit rolls with a caramel shell.",
    image:
      "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "A freshly fried sweet treat",
    minutes: 30,
    baseServings: 2,
    ingredients: [
      { name: "Saba bananas", quantity: 4, unit: "" },
      { name: "Lumpia wrappers", quantity: 4, unit: "" },
      { name: "Brown sugar", quantity: 4, unit: "tbsp" },
      { name: "Jackfruit", quantity: 100, unit: "g" },
      { name: "Cooking oil", quantity: 250, unit: "ml" },
    ],
    steps: [
      "Peel and halve the saba bananas lengthwise. Cut the jackfruit into thin strips.",
      "Place banana and jackfruit on a lumpia wrapper. Sprinkle with brown sugar, fold in the sides, and roll tightly.",
      "Heat oil in a pan over medium heat. Fry the rolls, turning until golden and crisp.",
      "Drain briefly and serve warm once the caramel coating has cooled slightly.",
    ],
    tip: "Seal the wrapper with a little water so the filling stays tucked inside.",
  },
];
