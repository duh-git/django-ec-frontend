import React from "react";

const CategoryList = ({ categories, onCategorySelect }) => {
  return (
    <section aria-labelledby="categories-heading">
      <h2 id="categories-heading" className="sr-only">
        Категории товаров
      </h2>
      <div className="flex overflow-x-auto space-x-4 py-4 px-2 -mx-2 scrollbar-hide">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategorySelect(category)}
            className="flex flex-col items-center p-4 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[100px] flex-shrink-0"
          >
            {/* <span className="text-2xl mb-2" aria-hidden="true">
              {category.icon}
            </span> */}
            <span className="text-sm font-medium text-gray-900 text-center">
              {category.name}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
};

export default CategoryList;
