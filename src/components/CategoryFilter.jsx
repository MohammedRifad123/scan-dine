import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const categories = ['All', 'Starters', 'Pasta', 'Pizza', 'Main Course', 'Drinks', 'Desserts'];

const CategoryFilter = ({ activeCategory, setActiveCategory }) => {
  return (
    <div className="flex items-center gap-4 overflow-x-auto py-2 no-scrollbar scroll-smooth">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setActiveCategory(category)}
          className={cn(
            "category-pill-luxury whitespace-nowrap",
            activeCategory === category && "active"
          )}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
