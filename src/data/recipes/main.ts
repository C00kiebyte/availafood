import type { Recipe } from "../../types/recipe";

export const mainRecipes: Recipe[] = [
  {
    id: "chicken-adobo",
    name: "Chicken adobo",
    category: "main",
    description: "A Filipino classic of tender chicken in a savoury-sour sauce.",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "A home-cooked chicken and rice meal",
    minutes: 50,
    baseServings: 2,
    ingredients: [
      { name: "Chicken", quantity: 500, unit: "g" },
      { name: "Soy sauce", quantity: 60, unit: "ml" },
      { name: "Vinegar", quantity: 60, unit: "ml" },
      { name: "Garlic", quantity: 5, unit: "cloves" },
      { name: "Bay leaves", quantity: 2, unit: "" },
      { name: "Black pepper", quantity: 0.5, unit: "tsp" },
      { name: "Rice", quantity: 2, unit: "cups" },
    ],
    steps: [
      "Combine the chicken, soy sauce, crushed garlic, and black pepper in a bowl. Let it marinate for at least 15 minutes if you have time.",
      "Put the chicken and marinade in a pot. Add the vinegar, bay leaves, and 120 ml water.",
      "Bring to a boil without stirring, then lower the heat, cover, and simmer for 30 minutes or until the chicken is tender.",
      "Uncover and simmer for 5–10 minutes to reduce the sauce. Serve hot with steamed rice.",
    ],
    tip: "Let the vinegar boil before stirring to mellow its sharpness.",
  },

  {
    id: "ginisang-monggo",
    name: "Ginisang monggo",
    category: "main",
    description: "Comforting mung beans with garlic, tomato, and leafy greens.",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "A hearty bowl of home-cooked food",
    minutes: 55,
    baseServings: 2,
    ingredients: [
      { name: "Mung beans", quantity: 150, unit: "g" },
      { name: "Tomato", quantity: 2, unit: "" },
      { name: "Onion", quantity: 1, unit: "" },
      { name: "Garlic", quantity: 3, unit: "cloves" },
      { name: "Moringa leaves", quantity: 1, unit: "cup" },
      { name: "Fish sauce", quantity: 1, unit: "tbsp" },
    ],
    steps: [
      "Rinse the mung beans. Simmer in 750 ml water for 35–40 minutes, until soft. Add a little water if the pot gets dry.",
      "In a separate pan, sauté the onion, garlic, and chopped tomato in a little oil until softened.",
      "Stir in the fish sauce and cooked mung beans with their cooking liquid. Simmer for 10 minutes.",
      "Fold in the moringa leaves and cook just until wilted. Serve with rice.",
    ],
    tip: "No malunggay? Spinach or other leafy greens work well stirred in at the end.",
  },

  {
    id: "pork-sinigang",
    name: "Pork sinigang",
    category: "main",
    description: "Tamarind-sour pork soup with vegetables and plenty of rice.",
    image:
      "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "A bowl of warm, home-cooked soup",
    minutes: 75,
    baseServings: 2,
    ingredients: [
      { name: "Pork", quantity: 500, unit: "g" },
      { name: "Tomato", quantity: 2, unit: "" },
      { name: "Onion", quantity: 1, unit: "" },
      { name: "Radish", quantity: 1, unit: "small" },
      { name: "Tamarind soup mix", quantity: 1, unit: "packet" },
      { name: "Water spinach", quantity: 2, unit: "cups" },
    ],
    steps: [
      "Put the pork in a pot with 1 litre of water. Bring to a boil and skim off any foam.",
      "Add the onion and tomatoes. Cover and simmer for about 50 minutes, until the pork is tender.",
      "Add the sliced radish and tamarind soup mix. Simmer for 8–10 minutes.",
      "Stir in the water spinach and cook for 2 minutes, just until wilted. Taste and season, then serve hot.",
    ],
    tip: "Add the leafy greens right at the end so they stay bright and tender.",
  },
];
