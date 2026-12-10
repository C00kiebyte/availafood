import { ArrowRight, Check } from "lucide-react";
import { categories } from "../data/categories";
import type { Category, CategoryId } from "../types/recipe";

type CategoryStepProps = {
  selectedCategory: Category;
  onSelectCategory: (categoryId: CategoryId) => void;
  onNext: () => void;
};

export function CategoryStep({
  selectedCategory,
  onSelectCategory,
  onNext,
}: CategoryStepProps) {
  return (
    <section className="flow-content category-screen">
      <div className="step-heading">
        <span className="section-kicker">FIRST THINGS FIRST</span>
        <h1>What sounds good?</h1>
        <p>Pick a kind of meal and we’ll take it from there.</p>
      </div>
      <div className="category-grid">
        {categories.map((category, index) => (
          <button
            aria-pressed={selectedCategory.id === category.id}
            className={`category-card ${selectedCategory.id === category.id ? "is-selected" : ""}`}
            key={category.id}
            onClick={() => onSelectCategory(category.id)}
            style={{ animationDelay: `${index * 45}ms` }}
            type="button"
          >
            <span className="category-photo">
              <img alt={category.imageAlt} src={category.image} />
              {selectedCategory.id === category.id && (
                <span className="category-check">
                  <Check size={14} />
                </span>
              )}
            </span>
            <span className="category-info">
              <strong>{category.name}</strong>
              <small>{category.description}</small>
            </span>
            <ArrowRight className="category-arrow" size={17} />
          </button>
        ))}
      </div>
      <div className="flow-actions">
        <span className="selection-note">
          <span className="selection-dot" /> {selectedCategory.name} selected
        </span>
        <button className="primary-button" onClick={onNext} type="button">
          Next, your ingredients <ArrowRight size={17} />
        </button>
      </div>
    </section>
  );
}
