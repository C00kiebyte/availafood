import type { Recipe } from "../../types/recipe";

export const sideRecipes: Recipe[] = [
  {
    id: "ensaladang-talong",
    name: "Ensaladang talong",
    category: "side",
    description: "Smoky grilled eggplant tossed with tomato, onion, and vinegar.",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "A fresh vegetable side dish",
    minutes: 25,
    baseServings: 2,
    ingredients: [
      { name: "Eggplant", quantity: 2, unit: "large" },
      { name: "Tomato", quantity: 2, unit: "" },
      { name: "Red onion", quantity: 0.5, unit: "" },
      { name: "Vinegar", quantity: 1, unit: "tbsp" },
      { name: "Fish sauce", quantity: 1, unit: "tsp" },
    ],
    steps: [
      "Grill or broil the whole eggplants, turning occasionally, until the skins are charred and the flesh is soft.",
      "Let them cool, then peel off the charred skin. Flatten the flesh gently with a fork.",
      "Dice the tomato and onion. Mix with vinegar and fish sauce.",
      "Spoon the dressing over the eggplant and serve at room temperature.",
    ],
    tip: "Char the skin well for a deeper smoky flavour, then peel it away before serving.",
  },

  {
    id: "garlic-rice",
    name: "Sinangag (garlic rice)",
    category: "side",
    description: "Golden, garlicky fried rice that makes a perfect side for any ulam.",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "A bowl of rice ready to serve",
    minutes: 15,
    baseServings: 2,
    ingredients: [
      { name: "Cooked rice", quantity: 3, unit: "cups" },
      { name: "Garlic", quantity: 6, unit: "cloves" },
      { name: "Cooking oil", quantity: 2, unit: "tbsp" },
      { name: "Salt", quantity: 0.5, unit: "tsp" },
    ],
    steps: [
      "Break up any clumps in the cooked rice. Mince the garlic.",
      "Warm the oil in a wok or wide pan over medium-low heat. Add the garlic and cook, stirring, until lightly golden.",
      "Add the rice and salt. Toss well, breaking up clumps, until the rice is hot and evenly coated.",
      "Taste and adjust the seasoning. Serve alongside your favourite ulam.",
    ],
    tip: "Day-old rice fries best. Freshly cooked rice works too—spread it out to cool first.",
  },
];
