import React from "react";
import { useNavigate } from "react-router-dom";

// const mediaUrl = "http://localhost:8000/";
const mediaUrl = "http://192.168.0.4:8000/";

const ProductCard = ({ product, onAddToCart }) => {
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    onAddToCart(product);
  };

  const handleProductClick = () => {
    navigate(`/product/${product.slug}`);
  };

  // Формируем URL изображения
  const imageUrl =
    product.primary_image?.image ||
    product.images?.[0]?.image_url ||
    "https://via.placeholder.com/300x300?text=No+Image";

  return (
    <article
      className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
      aria-labelledby={`product-title-${product.id}`}
      onClick={handleProductClick}
    >
      <div className="aspect-w-1 aspect-h-1 bg-gray-200">
        <img
          src={mediaUrl + imageUrl}
          alt={product.name}
          className="w-full h-48 object-contain"
        />
      </div>

      <div className="p-3">
        {/* Статус доступности вынесен на отдельную строку */}
        {!product.is_available && (
          <div className="mb-2">
            <span
              className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-800"
              aria-label="Нет в наличии"
            >
              Нет в наличии
            </span>
          </div>
        )}

        <h3
          id={`product-title-${product.id}`}
          className="text-base font-semibold text-gray-900 hover:text-blue-600 mb-1 line-clamp-2"
        >
          {product.name}
        </h3>

        <p className="text-xs text-gray-600 mb-2">{product.category_name}</p>

        <div className="flex items-center mb-3">
          <div
            className="flex text-yellow-400 text-sm"
            aria-label={`Рейтинг: ${product.average_rating || 0} из 5 звезд`}
          >
            {"★".repeat(Math.floor(product.average_rating || 0))}
            {"☆".repeat(5 - Math.floor(product.average_rating || 0))}
          </div>
          <span className="ml-1 text-xs text-gray-600">
            ({product.review_count || 0})
          </span>
        </div>

        {/* Цена и кнопка на отдельных строках */}
        <div className="space-y-2">
          <span className="text-xl font-bold text-gray-900 block">
            {parseFloat(product.price).toLocaleString("ru-RU")} ₽
          </span>

          <button
            onClick={handleAddToCart}
            disabled={!product.is_available}
            className={`w-full py-2 rounded-lg font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 text-sm ${
              product.is_available
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
            aria-label={`Добавить ${product.name} в корзину`}
          >
            {product.is_available ? "В корзину" : "Нет в наличии"}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
