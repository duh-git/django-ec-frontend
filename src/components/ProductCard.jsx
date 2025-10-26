import React from "react";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product, onAddToCart }) => {
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    onAddToCart(product);
  };

  const handleProductClick = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <article
      className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
      aria-labelledby={`product-title-${product.id}`}
      onClick={handleProductClick}
    >
      <div className="aspect-w-1 aspect-h-1 bg-gray-200">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover"
        />
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3
            id={`product-title-${product.id}`}
            className="text-lg font-semibold text-gray-900 hover:text-blue-600"
          >
            {product.name}
          </h3>
          {!product.inStock && (
            <span
              className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-800 ml-2 flex-shrink-0"
              aria-label="Нет в наличии"
            >
              Нет в наличии
            </span>
          )}
        </div>

        <p className="text-sm text-gray-600 mb-2">{product.category}</p>

        <div className="flex items-center mb-3">
          <div
            className="flex text-yellow-400"
            aria-label={`Рейтинг: ${product.rating} из 5 звезд`}
          >
            {"★".repeat(Math.floor(product.rating))}
            {"☆".repeat(5 - Math.floor(product.rating))}
          </div>
          <span className="ml-2 text-sm text-gray-600">({product.rating})</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-gray-900">
            {product.price.toLocaleString("ru-RU")} ₽
          </span>

          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`px-4 py-2 rounded-lg font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
              product.inStock
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
            aria-label={`Добавить ${product.name} в корзину`}
          >
            {product.inStock ? "В корзину" : "Нет в наличии"}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
