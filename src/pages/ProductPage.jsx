/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Navigation from "../components/Navigation";
import { apiService } from "../services/api";
import { userProfile } from "../data/mockData";

// Компонент сводки оценок
const RatingSummary = ({ reviews }) => {
  const ratingDistribution = [0, 0, 0, 0, 0]; // 5,4,3,2,1 звезды
  let totalReviews = reviews.length;
  let averageRating = 0;

  if (totalReviews > 0) {
    reviews.forEach((review) => {
      ratingDistribution[5 - review.rating]++; // Инвертируем индексы (5 звезд = индекс 0)
    });
    averageRating =
      reviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews;
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <h3 className="text-xl font-semibold text-gray-900 mb-4">
        Сводка оценок
      </h3>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Средний рейтинг */}
        <div className="flex flex-col items-center justify-center">
          <div className="text-4xl font-bold text-gray-900 mb-2">
            {averageRating.toFixed(1)}
          </div>
          <div className="flex text-yellow-400 text-lg mb-2">
            {"★".repeat(Math.floor(averageRating))}
            {"☆".repeat(5 - Math.floor(averageRating))}
          </div>
          <div className="text-sm text-gray-600">{totalReviews} отзывов</div>
        </div>

        {/* Распределение по звездам */}
        <div className="flex-1 space-y-2">
          {[5, 4, 3, 2, 1].map((stars, index) => {
            const count = ratingDistribution[index];
            const percentage =
              totalReviews > 0 ? (count / totalReviews) * 100 : 0;

            return (
              <div key={stars} className="flex items-center space-x-3">
                <span className="text-sm font-medium text-gray-700 w-8">
                  {stars} ★
                </span>
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-yellow-400 h-2 rounded-full"
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
                <span className="text-sm text-gray-600 w-12">{count}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// Компонент отзыва
const ReviewItem = ({ review }) => {
  return (
    <div className="border-b border-gray-200 pb-6 mb-6 last:border-b-0 last:mb-0">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h4 className="font-semibold text-gray-900">
            {review.user_name || review.user_email}
          </h4>
          <div className="flex items-center space-x-1 mt-1">
            <div className="flex text-yellow-400">
              {"★".repeat(review.rating)}
              {"☆".repeat(5 - review.rating)}
            </div>
            <span className="text-sm text-gray-500">
              {new Date(review.created_at).toLocaleDateString("ru-RU")}
            </span>
          </div>
        </div>
      </div>

      {review.comment && (
        <p className="text-gray-700 leading-relaxed mb-3">{review.comment}</p>
      )}

      {review.admin_response && (
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <svg
                className="w-4 h-4 text-blue-600"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div>
              <h5 className="font-medium text-blue-900 mb-1">Ответ магазина</h5>
              <p className="text-blue-800 text-sm">{review.admin_response}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const ProductPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);

  // Загрузка данных товара
  useEffect(() => {
    loadProductData();
  }, [slug]);

  const loadProductData = async () => {
    setIsLoading(true);
    try {
      const productData = await apiService.getProduct(slug);
      setProduct(productData);

      // Загрузка похожих товаров
      const related = await apiService.getProducts({
        category: productData.category,
        limit: 4,
      });
      setRelatedProducts(related.results || related);

      await loadReviews(productData.id);
    } catch (err) {
      setError("Товар не найден");
      console.error("Error loading product:", err);
    } finally {
      setIsLoading(false);
    }
  };
  const loadReviews = async () => {
    setReviewsLoading(true);
    try {
      // Предполагая, что у API есть endpoint для получения отзывов по продукту
      const reviewsData = await apiService.request(`/products/${slug}/reviews`);
      setReviews(reviewsData.results || reviewsData);
    } catch (err) {
      console.error("Error loading reviews:", err);
      setReviews([]);
    } finally {
      setReviewsLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (product.is_available) {
      console.log(`Added ${quantity} of ${product.name} to cart`);
    }
  };

  const handleBuyNow = () => {
    if (product.is_available) {
      console.log(`Buying ${quantity} of ${product.name}`);
    }
  };

  const handleEditProduct = () => {
    navigate(`/product/edit/${product.slug}`);
  };

  const handleDeleteProduct = async () => {
    if (window.confirm("Вы уверены, что хотите удалить этот товар?")) {
      try {
        apiService.deleteProduct(product.slug);
        navigate("/");
      } catch (err) {
        setError("Ошибка при удалении товара");
        console.error("Error deleting product:", err);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header
          userProfile={userProfile}
          cartItemsCount={0}
          onProfileClick={() => {}}
          onCartClick={() => {}}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            {error || "Товар не найден"}
          </h1>
          <button
            onClick={() => navigate("/")}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Вернуться на главную
          </button>
        </div>
      </div>
    );
  }

  const productImages =
    product.images && product.images.length > 0
      ? product.images.map((img) => "http://localhost:8000" + img.image_url)
      : ["http://localhost:8000/media/products/no-photo.png"];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        userProfile={userProfile}
        cartItemsCount={3}
        onProfileClick={() => {}}
        onCartClick={() => {}}
      />

      {/* Основная навигация */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3">
            <Navigation />
          </div>
        </div>
      </div>

      {/* Хлебные крошки */}
      <nav
        className="bg-white border-b border-gray-200"
        aria-label="Хлебные крошки"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-4">
            <ol className="flex items-center space-x-2 text-sm">
              <li>
                <a
                  href="/"
                  className="text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                >
                  Главная
                </a>
              </li>
              <li className="flex items-center">
                <span className="text-gray-400 mx-2">/</span>
                <a
                  href={`/catalog/${product.category_slug}`}
                  className="text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                >
                  {product.category_name}
                </a>
              </li>
              <li className="flex items-center">
                <span className="text-gray-400 mx-2">/</span>
                <span className="text-gray-900 font-medium" aria-current="page">
                  {product.name}
                </span>
              </li>
            </ol>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Основная информация о товаре */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Галерея изображений */}
            <div className="space-y-4">
              <div className="aspect-w-1 aspect-h-1 bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={productImages[selectedImage]}
                  alt={product.name}
                  className="w-full h-96 object-contain"
                />
              </div>

              {/* Миниатюры */}
              <div className="grid grid-cols-5 gap-2">
                {productImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-w-1 aspect-h-1 bg-gray-100 rounded-md overflow-hidden border-2 ${
                      selectedImage === index
                        ? "border-blue-500"
                        : "border-transparent"
                    } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} - вид ${index + 1}`}
                      className="w-full h-16 object-contain"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Информация о товаре */}
            <div className="space-y-6">
              <h1 className="text-3xl font-bold text-gray-900">
                {product.name}
              </h1>

              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <div className="flex text-yellow-400">
                    {"★".repeat(Math.floor(product.average_rating || 0))}
                    {"☆".repeat(5 - Math.floor(product.average_rating || 0))}
                  </div>
                  <span className="ml-2 text-sm text-gray-600">
                    ({product.review_count || 0})
                  </span>
                </div>
                <span className="text-sm text-green-600 font-medium">
                  {product.is_available ? "В наличии" : "Нет в наличии"}
                </span>
              </div>

              <div className="flex items-baseline space-x-2">
                <span className="text-4xl font-bold text-gray-900">
                  {parseFloat(product.price).toLocaleString("ru-RU")} ₽
                </span>
              </div>

              <p className="text-gray-700 leading-relaxed">
                {product.description}
              </p>

              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <label className="text-sm font-medium text-gray-700">
                    Количество:
                  </label>
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-100"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      min="1"
                      value={quantity}
                      onChange={(e) =>
                        setQuantity(Math.max(1, parseInt(e.target.value) || 1))
                      }
                      className="w-16 h-10 text-center border-0 focus:ring-0"
                    />
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <button
                    onClick={handleAddToCart}
                    disabled={!product.is_available}
                    className={`flex-1 py-3 px-6 rounded-lg font-medium ${
                      product.is_available
                        ? "bg-blue-600 text-white hover:bg-blue-700"
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    {product.is_available
                      ? "Добавить в корзину"
                      : "Нет в наличии"}
                  </button>
                  <button
                    onClick={handleBuyNow}
                    disabled={!product.is_available}
                    className={`flex-1 py-3 px-6 rounded-lg font-medium ${
                      product.is_available
                        ? "bg-green-600 text-white hover:bg-green-700"
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    Купить сейчас
                  </button>
                </div>

                {/* Кнопки управления для админов */}
                {/* {userProfile.isLoggedIn && userProfile.isStaff && ( */}
                <div className="flex space-x-4">
                  <button
                    onClick={handleEditProduct}
                    className="flex-1 py-3 px-6 rounded-lg font-medium bg-blue-600 text-white hover:bg-blue-700"
                  >
                    Редактировать
                  </button>
                  <button
                    onClick={handleDeleteProduct}
                    className="flex-1 py-3 px-6 rounded-lg font-medium bg-red-600 text-white hover:bg-red-700"
                  >
                    Удалить
                  </button>
                </div>
                {/* )} */}
              </div>
            </div>
          </div>
        </div>

        {/* Детальная информация */}
        <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              {["description", "specifications", "reviews"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-6 text-sm font-medium border-b-2 ${
                    activeTab === tab
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {tab === "description" && "Описание"}
                  {tab === "specifications" && "Характеристики"}
                  {tab === "reviews" && `Отзывы (${reviews.length})`}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === "description" && (
              <div className="prose max-w-none">
                <p>{product.description}</p>
              </div>
            )}

            {activeTab === "specifications" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-gray-600">Категория</span>
                    <span className="font-medium">{product.category_name}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-gray-600">Бренд</span>
                    <span className="font-medium">{product.brand_name}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-gray-600">Гарантия</span>
                    <span className="font-medium">
                      {product.warranty_months} месяцев
                    </span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="space-y-6">
                {/* Сводка оценок */}
                <RatingSummary reviews={reviews} />

                {/* Список отзывов */}
                {reviewsLoading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-2 text-gray-600">Загрузка отзывов...</p>
                  </div>
                ) : reviews.length > 0 ? (
                  <div>
                    {reviews.map((review) => (
                      <ReviewItem key={review.id} review={review} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="text-gray-400 mb-4">
                      <svg
                        className="w-16 h-16 mx-auto"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1}
                          d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      Отзывов пока нет
                    </h3>
                    <p className="text-gray-600">
                      Будьте первым, кто оставит отзыв об этом товаре
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductPage;
