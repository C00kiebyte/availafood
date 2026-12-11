import { useState, type FormEvent } from "react";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import defaultRecipeImage from "../assets/hero.png";
import { categories } from "../data/categories";
import type { CategoryId, Recipe, RecipeIngredient } from "../types/recipe";

type RecipeManagerProps = {
  recipes: Recipe[];
  storageError: string | null;
  onSaveRecipes: (recipes: Recipe[]) => boolean;
};

type RecipeDraft = {
  name: string;
  category: CategoryId;
  description: string;
  image: string;
  imageAlt: string;
  minutes: string;
  baseServings: string;
  ingredients: string;
  steps: string;
  tip: string;
};

function createDraft(recipe?: Recipe): RecipeDraft {
  return {
    name: recipe?.name ?? "",
    category: recipe?.category ?? "main",
    description: recipe?.description ?? "",
    image: recipe?.image ?? defaultRecipeImage,
    imageAlt: recipe?.imageAlt ?? "",
    minutes: String(recipe?.minutes ?? 30),
    baseServings: String(recipe?.baseServings ?? 2),
    ingredients:
      recipe?.ingredients
        .map(({ name, quantity, unit }) => `${name} | ${quantity} | ${unit}`)
        .join("\n") ?? "",
    steps: recipe?.steps.join("\n") ?? "",
    tip: recipe?.tip ?? "",
  };
}

function parseIngredients(text: string): RecipeIngredient[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, index) => {
      const [name, rawQuantity, unit = ""] = line.split("|").map((part) => part.trim());
      const quantity = Number(rawQuantity);
      if (!name || !rawQuantity || !Number.isFinite(quantity) || quantity < 0) {
        throw new Error(`Ingredient line ${index + 1} needs this format: name | quantity | unit.`);
      }
      return { name, quantity, unit };
    });
}

export function RecipeManager({
  recipes,
  storageError,
  onSaveRecipes,
}: RecipeManagerProps) {
  const [draft, setDraft] = useState<RecipeDraft | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  function startCreate() {
    setEditingId(null);
    setDraft(createDraft());
    setMessage(null);
  }

  function startEdit(recipe: Recipe) {
    setEditingId(recipe.id);
    setDraft(createDraft(recipe));
    setMessage(null);
  }

  function cancelEdit() {
    setDraft(null);
    setEditingId(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft) return;

    try {
      const ingredients = parseIngredients(draft.ingredients);
      const steps = draft.steps.split("\n").map((line) => line.trim()).filter(Boolean);
      if (!ingredients.length) throw new Error("Add at least one ingredient.");
      if (!steps.length) throw new Error("Add at least one cooking step.");

      const recipe: Recipe = {
        id: editingId ?? crypto.randomUUID(),
        name: draft.name.trim(),
        category: draft.category,
        description: draft.description.trim(),
        image: draft.image.trim() || defaultRecipeImage,
        imageAlt: draft.imageAlt.trim() || `${draft.name.trim()} recipe`,
        minutes: Number(draft.minutes),
        baseServings: Number(draft.baseServings),
        ingredients,
        steps,
        tip: draft.tip.trim(),
      };
      const nextRecipes = editingId
        ? recipes.map((item) => (item.id === editingId ? recipe : item))
        : [recipe, ...recipes];
      if (onSaveRecipes(nextRecipes)) {
        setMessage(editingId ? "Recipe updated." : "Recipe added.");
        cancelEdit();
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not save this recipe.");
    }
  }

  function deleteRecipe(recipe: Recipe) {
    if (!window.confirm(`Delete "${recipe.name}"? This cannot be undone.`)) return;
    if (onSaveRecipes(recipes.filter(({ id }) => id !== recipe.id))) {
      setMessage(`Deleted "${recipe.name}".`);
      if (editingId === recipe.id) cancelEdit();
    }
  }

  function updateDraft<Key extends keyof RecipeDraft>(key: Key, value: RecipeDraft[Key]) {
    setDraft((current) => (current ? { ...current, [key]: value } : current));
  }

  return (
    <main className="recipe-manager">
      <header className="recipe-manager-heading">
        <div>
          <span className="section-kicker">YOUR OFFLINE COLLECTION</span>
          <h1>Manage recipes</h1>
          <p>
            Add, edit, or remove recipes. Changes are saved in this browser on this device.
          </p>
        </div>
        <div className="recipe-manager-actions">
          <button className="primary-button" onClick={startCreate} type="button">
            <Plus size={16} /> Add recipe
          </button>
        </div>
      </header>

      {storageError && <p className="manager-alert" role="alert">{storageError}</p>}
      {message && <p className="manager-message" role="status">{message}</p>}

      {draft && (
        <form className="recipe-editor" onSubmit={handleSubmit}>
          <div className="recipe-editor-heading">
            <h2>{editingId ? "Edit recipe" : "New recipe"}</h2>
            <button
              aria-label="Close recipe form"
              className="manager-icon-button"
              onClick={cancelEdit}
              type="button"
            >
              <X size={18} />
            </button>
          </div>
          <div className="recipe-editor-grid">
            <label>
              Recipe name
              <input
                onChange={(event) => updateDraft("name", event.target.value)}
                required
                value={draft.name}
              />
            </label>
            <label>
              Category
              <select
                onChange={(event) => updateDraft("category", event.target.value as CategoryId)}
                value={draft.category}
              >
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </select>
            </label>
            <label className="editor-wide">
              Description
              <input
                onChange={(event) => updateDraft("description", event.target.value)}
                required
                value={draft.description}
              />
            </label>
            <label>
              Cooking time (minutes)
              <input
                min="1"
                onChange={(event) => updateDraft("minutes", event.target.value)}
                required
                type="number"
                value={draft.minutes}
              />
            </label>
            <label>
              Base servings
              <input
                min="1"
                onChange={(event) => updateDraft("baseServings", event.target.value)}
                required
                type="number"
                value={draft.baseServings}
              />
            </label>
            <label className="editor-wide">
              Image URL <span>(optional; defaults to a bundled image)</span>
              <input
                onChange={(event) => updateDraft("image", event.target.value)}
                value={draft.image}
              />
            </label>
            <label className="editor-wide">
              Image description
              <input
                onChange={(event) => updateDraft("imageAlt", event.target.value)}
                value={draft.imageAlt}
              />
            </label>
            <label className="editor-wide">
              Ingredients <span>(one per line: name | quantity | unit)</span>
              <textarea
                onChange={(event) => updateDraft("ingredients", event.target.value)}
                placeholder={"Chicken | 500 | g\nGarlic | 3 | cloves"}
                required
                rows={5}
                value={draft.ingredients}
              />
            </label>
            <label className="editor-wide">
              Cooking steps <span>(one step per line)</span>
              <textarea
                onChange={(event) => updateDraft("steps", event.target.value)}
                required
                rows={5}
                value={draft.steps}
              />
            </label>
            <label className="editor-wide">
              Tip <span>(optional)</span>
              <input
                onChange={(event) => updateDraft("tip", event.target.value)}
                value={draft.tip}
              />
            </label>
          </div>
          <div className="recipe-editor-actions">
            <button className="manager-button" onClick={cancelEdit} type="button">Cancel</button>
            <button className="primary-button" type="submit">
              {editingId ? "Save changes" : "Create recipe"}
            </button>
          </div>
        </form>
      )}

      <div className="recipe-list-heading">
        <h2>Recipes <span>{recipes.length}</span></h2>
      </div>
      {recipes.length ? (
        <ul className="managed-recipe-list">
          {recipes.map((recipe) => (
            <li className="managed-recipe" key={recipe.id}>
              <img alt="" src={recipe.image || defaultRecipeImage} />
              <div className="managed-recipe-copy">
                <strong>{recipe.name}</strong>
                <span>{categories.find(({ id }) => id === recipe.category)?.name} · {recipe.minutes} min · serves {recipe.baseServings}</span>
              </div>
              <button
                aria-label={`Edit ${recipe.name}`}
                className="manager-icon-button"
                onClick={() => startEdit(recipe)}
                type="button"
              >
                <Pencil size={16} />
              </button>
              <button
                aria-label={`Delete ${recipe.name}`}
                className="manager-icon-button manager-delete-button"
                onClick={() => deleteRecipe(recipe)}
                type="button"
              >
                <Trash2 size={16} />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="manager-empty">No recipes yet. Add your first recipe to get started.</p>
      )}
    </main>
  );
}
