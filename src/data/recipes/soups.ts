import type { Recipe } from "../../types/recipe";

export const soupRecipes: Recipe[] = [
  {
    id: "chicken-tinola",
    name: "Chicken tinola",
    category: "soup",
    description: "Ginger-rich chicken soup with sayote and leafy greens.",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "A bowl of Filipino-style chicken soup",
    minutes: 55,
    baseServings: 2,
    ingredients: [
      { name: "Chicken", quantity: 500, unit: "g" },
      { name: "Ginger", quantity: 30, unit: "g" },
      { name: "Onion", quantity: 1, unit: "" },
      { name: "Sayote", quantity: 1, unit: "" },
      { name: "Moringa leaves", quantity: 1, unit: "cup" },
      { name: "Fish sauce", quantity: 1, unit: "tbsp" },
    ],
    steps: [
      "Sauté the sliced ginger and onion in a pot with a little oil until fragrant.",
      "Add the chicken and fish sauce. Cook, turning the pieces, until lightly browned.",
      "Pour in 1 litre of water. Bring to a boil, then cover and simmer for 30 minutes.",
      "Add sliced sayote and cook until tender. Stir in the moringa leaves just before serving.",
    ],
    tip: "Green papaya can stand in for sayote. Add either while the chicken simmers.",
  },

  {
    id: "sinigang-na-isda",
    name: "Sinigang na isda",
    category: "soup",
    description: "A light, tangy tamarind fish soup with tomatoes and greens.",
    image:
      "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "A bowl of tangy Filipino-style soup",
    minutes: 35,
    baseServings: 2,
    ingredients: [
      { name: "Milkfish", quantity: 400, unit: "g" },
      { name: "Tomato", quantity: 2, unit: "" },
      { name: "Onion", quantity: 1, unit: "" },
      { name: "Radish", quantity: 1, unit: "small" },
      { name: "Tamarind soup mix", quantity: 1, unit: "packet" },
      { name: "Water spinach", quantity: 2, unit: "cups" },
    ],
    steps: [
      "Bring 1 litre of water to a boil in a pot. Add the onion, tomatoes, and sliced radish.",
      "Simmer for 8–10 minutes, then stir in the tamarind soup mix.",
      "Add the fish pieces and simmer gently for 8–10 minutes, until just cooked through.",
      "Stir in the water spinach and cook until wilted. Taste the broth and serve hot.",
    ],
    tip: "Keep the soup at a gentle simmer once the fish is added so the pieces stay whole.",
  },
];
