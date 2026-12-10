import type { Recipe } from "../../types/recipe";

export const breakfastRecipes: Recipe[] = [
  {
    id: "tapsilog",
    name: "Tapsilog",
    category: "breakfast",
    description: "A Filipino breakfast favourite: tapa, sinangag, and a fried egg.",
    image:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "A hearty plate of breakfast with rice and egg",
    minutes: 30,
    baseServings: 2,
    ingredients: [
      { name: "Beef", quantity: 300, unit: "g" },
      { name: "Garlic", quantity: 3, unit: "cloves" },
      { name: "Soy sauce", quantity: 2, unit: "tbsp" },
      { name: "Vinegar", quantity: 1, unit: "tbsp" },
      { name: "Eggs", quantity: 2, unit: "" },
      { name: "Cooked rice", quantity: 2, unit: "cups" },
    ],
    steps: [
      "Slice the beef thinly. Mix with soy sauce, vinegar, and half the minced garlic; marinate for 15 minutes.",
      "Pan-fry the beef with a splash of water until tender and the liquid has mostly evaporated. Set aside.",
      "In the same pan, add a little oil and the remaining garlic. Stir-fry the rice until hot.",
      "Fry the eggs to your liking. Serve the beef and egg with garlic rice.",
    ],
    tip: "Slice the beef across the grain for more tender tapa.",
  },

  {
    id: "arroz-caldo",
    name: "Arroz caldo",
    category: "breakfast",
    description: "Ginger-scented chicken and rice porridge for a comforting start.",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "A warm bowl of rice porridge",
    minutes: 55,
    baseServings: 2,
    ingredients: [
      { name: "Chicken", quantity: 300, unit: "g" },
      { name: "Rice", quantity: 150, unit: "g" },
      { name: "Ginger", quantity: 30, unit: "g" },
      { name: "Onion", quantity: 1, unit: "" },
      { name: "Garlic", quantity: 3, unit: "cloves" },
      { name: "Fish sauce", quantity: 1, unit: "tbsp" },
    ],
    steps: [
      "Rinse the rice. Slice the ginger and chop the onion and garlic.",
      "Sauté the garlic, onion, and ginger in a pot with a little oil until fragrant. Add the chicken and brown lightly.",
      "Stir in the rice and fish sauce, then add 1.2 litres of water. Bring to a boil.",
      "Lower the heat and simmer, stirring often, for 35–40 minutes until the rice is soft and the chicken is cooked through.",
    ],
    tip: "Stir regularly near the end so the rice doesn’t stick to the bottom of the pot.",
  },
];
