import type { Recipe } from "../../types/recipe";

export const snackRecipes: Recipe[] = [
  {
    id: "lumpiang-shanghai",
    name: "Lumpiang Shanghai",
    category: "snack",
    description: "Crisp, savoury spring rolls for merienda or sharing.",
    image:
      "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "A freshly prepared, crispy snack",
    minutes: 40,
    baseServings: 2,
    ingredients: [
      { name: "Ground pork", quantity: 250, unit: "g" },
      { name: "Carrot", quantity: 1, unit: "small" },
      { name: "Onion", quantity: 0.5, unit: "" },
      { name: "Egg", quantity: 1, unit: "" },
      { name: "Lumpia wrappers", quantity: 12, unit: "" },
    ],
    steps: [
      "Finely grate the carrot and chop the onion. Mix with the ground pork, egg, salt, and pepper.",
      "Place a spoonful of filling near one edge of a wrapper. Fold in the sides and roll tightly, sealing the edge with water.",
      "Heat a shallow layer of oil in a pan over medium heat. Fry the rolls in batches, turning until golden and cooked through.",
      "Drain on paper towels and serve warm with a simple vinegar dipping sauce.",
    ],
    tip: "Keep unused wrappers under a damp cloth so they don’t dry out while you roll.",
  },

  {
    id: "banana-cue",
    name: "Banana cue",
    category: "snack",
    description: "Caramelised saba bananas on a stick, just like the merienda favourite.",
    image:
      "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "A warm, sweet snack",
    minutes: 20,
    baseServings: 2,
    ingredients: [
      { name: "Saba bananas", quantity: 4, unit: "" },
      { name: "Brown sugar", quantity: 100, unit: "g" },
      { name: "Cooking oil", quantity: 250, unit: "ml" },
    ],
    steps: [
      "Peel the saba bananas. Heat the oil in a deep pan over medium heat.",
      "Carefully add the bananas and fry, turning occasionally, until lightly golden.",
      "Sprinkle in the brown sugar. Gently turn the bananas as the sugar melts and coats them in a glossy caramel.",
      "Remove with tongs and let cool slightly. Thread onto skewers if you like, then enjoy warm.",
    ],
    tip: "Use medium heat so the sugar caramelises without burning.",
  },
];
