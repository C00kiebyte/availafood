const ingredientAliases: Record<string, string> = {
  "all-purpose cream": "cream",
  "all purpose cream": "cream",
  asukal: "sugar",
  asin: "salt",
  bawang: "garlic",
  "bay leaves": "bay leaf",
  "black pepper": "pepper",
  "brown sugar": "sugar",
  "cooked rice": "rice",
  "dahon ng laurel": "bay leaf",
  eggs: "egg",
  itlog: "egg",
  "ground pork": "pork",
  luya: "ginger",
  "green papaya": "papaya",
  "graham crackers": "graham cracker",
  "jack fruit": "jackfruit",
  kamatis: "tomato",
  kanin: "rice",
  kangkong: "water spinach",
  laurel: "bay leaf",
  "lumpia wrapper": "lumpia wrapper",
  "lumpia wrappers": "lumpia wrapper",
  "malunggay leaves": "moringa leaves",
  malunggay: "moringa leaves",
  mangga: "mango",
  mangoes: "mango",
  manok: "chicken",
  monggo: "mung bean",
  munggo: "mung bean",
  "mung beans": "mung bean",
  baboy: "pork",
  baka: "beef",
  patis: "fish sauce",
  "red onion": "onion",
  saba: "saba banana",
  "saba bananas": "saba banana",
  banana: "saba banana",
  bananas: "saba banana",
  saging: "saba banana",
  "saging na saba": "saba banana",
  sibuyas: "onion",
  "sinigang mix": "tamarind soup mix",
  mantika: "cooking oil",
  paminta: "pepper",
  suka: "vinegar",
  talong: "eggplant",
  toyo: "soy sauce",
  tomatoes: "tomato",
  bangus: "fish",
  milkfish: "fish",
};

const ingredientVariants = Object.entries(ingredientAliases).reduce<
  Record<string, string[]>
>((variants, [spelling, canonical]) => {
  variants[canonical] = [...(variants[canonical] ?? []), spelling];
  return variants;
}, {});

function cleanIngredient(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ");
}

function canonicalIngredient(normalised: string) {
  return Object.hasOwn(ingredientAliases, normalised)
    ? ingredientAliases[normalised]
    : normalised;
}

export function normaliseIngredient(value: string) {
  return canonicalIngredient(cleanIngredient(value));
}

function ingredientSpellings(value: string) {
  const normalised = cleanIngredient(value);
  const canonical = canonicalIngredient(normalised);
  const knownSpellings = Object.hasOwn(ingredientVariants, canonical)
    ? ingredientVariants[canonical]
    : [];

  return [...new Set([normalised, canonical, ...knownSpellings])];
}

function editDistance(left: string, right: string) {
  const matrix = Array.from({ length: left.length + 1 }, () =>
    Array<number>(right.length + 1).fill(0),
  );

  for (let row = 0; row <= left.length; row += 1) matrix[row][0] = row;
  for (let column = 0; column <= right.length; column += 1) {
    matrix[0][column] = column;
  }

  for (let row = 1; row <= left.length; row += 1) {
    for (let column = 1; column <= right.length; column += 1) {
      const substitutionCost =
        left[row - 1] === right[column - 1] ? 0 : 1;
      matrix[row][column] = Math.min(
        matrix[row - 1][column] + 1,
        matrix[row][column - 1] + 1,
        matrix[row - 1][column - 1] + substitutionCost,
      );

      if (
        row > 1 &&
        column > 1 &&
        left[row - 1] === right[column - 2] &&
        left[row - 2] === right[column - 1]
      ) {
        matrix[row][column] = Math.min(
          matrix[row][column],
          matrix[row - 2][column - 2] + 1,
        );
      }
    }
  }

  return matrix[left.length][right.length];
}

export function ingredientsMatch(first: string, second: string) {
  const leftSpellings = ingredientSpellings(first);
  const rightSpellings = ingredientSpellings(second);

  return leftSpellings.some((left) =>
    rightSpellings.some((right) => {
      if (left === right) return true;

      const longestLength = Math.max(left.length, right.length);
      if (longestLength < 4) return false;

      const allowedDistance = longestLength >= 10 ? 2 : 1;
      if (Math.abs(left.length - right.length) > allowedDistance) return false;

      const distance = editDistance(left, right);
      return distance <= allowedDistance && distance / longestLength <= 0.2;
    }),
  );
}

export function pantryHasIngredient(
  pantry: readonly string[],
  ingredient: string,
) {
  return pantry.some((item) => ingredientsMatch(item, ingredient));
}
