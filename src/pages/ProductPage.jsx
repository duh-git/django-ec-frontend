import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Navigation from "../components/Navigation";
import { products, userProfile } from "../data/mockData";
// import { categories } from "../data/mockData";

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");

  // Находим товар по ID
  const product = products.find((p) => p.id === parseInt(id));

  // Если товар не найден
  if (!product) {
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
            Товар не найден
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

  // Mock изображения для галереи
  const productImages = [
    product.image,
    "https://via.placeholder.com/600x600/3B82F6/FFFFFF?text=Front+View",
    "https://via.placeholder.com/600x600/EF4444/FFFFFF?text=Side+View",
    "https://via.placeholder.com/600x600/10B981/FFFFFF?text=Back+View",
    "https://via.placeholder.com/600x600/F59E0B/FFFFFF?text=Details",
  ];

  // Похожие товары
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (product.inStock) {
      // Логика добавления в корзину
      console.log(`Added ${quantity} of ${product.name} to cart`);
      // Здесь можно добавить уведомление
    }
  };

  const handleBuyNow = () => {
    if (product.inStock) {
      // Логика быстрой покупки
      console.log(`Buying ${quantity} of ${product.name}`);
    }
  };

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
                  href={`#${product.category}`}
                  className="text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                >
                  {product.category}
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
              {/* Основное изображение */}
              <div className="aspect-w-1 aspect-h-1 bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={productImages[selectedImage]}
                  alt={product.name}
                  className="w-full h-96 object-cover cursor-zoom-in"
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
                    aria-label={`Просмотр изображения ${index + 1}`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} - вид ${index + 1}`}
                      className="w-full h-16 object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Информация о товаре */}
            <div className="space-y-6">
              {/* Заголовок и рейтинг */}
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {product.name}
                </h1>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex items-center">
                    <div
                      className="flex text-yellow-400"
                      aria-label={`Рейтинг: ${product.rating} из 5 звезд`}
                    >
                      {"★".repeat(Math.floor(product.rating))}
                      {"☆".repeat(5 - Math.floor(product.rating))}
                    </div>
                    <span className="ml-2 text-sm text-gray-600">
                      ({product.rating})
                    </span>
                  </div>
                  <span className="text-sm text-gray-500">•</span>
                  <span className="text-sm text-green-600 font-medium">
                    {product.inStock ? "В наличии" : "Нет в наличии"}
                  </span>
                </div>
              </div>

              {/* Цена */}
              <div className="flex items-baseline space-x-2">
                <span className="text-4xl font-bold text-gray-900">
                  {product.price.toLocaleString("ru-RU")} ₽
                </span>
                <span className="text-lg text-gray-500 line-through">
                  {Math.round(product.price * 1.2).toLocaleString("ru-RU")} ₽
                </span>
                <span className="bg-red-100 text-red-800 text-sm font-medium px-2 py-1 rounded">
                  -20%
                </span>
              </div>

              {/* Краткое описание */}
              <p className="text-gray-700 leading-relaxed">
                {product.name} - это премиальный продукт категории{" "}
                {product.category}. Высокое качество материалов и передовые
                технологии обеспечивают надежность и долговечность
                использования.
              </p>

              {/* Характеристики */}
              <div className="space-y-2">
                <h3 className="font-semibold text-gray-900">
                  Основные характеристики:
                </h3>
                <ul className="text-gray-700 space-y-1">
                  <li>• Высокое качество сборки</li>
                  <li>• Гарантия 2 года</li>
                  <li>• Бесплатная доставка</li>
                  <li>• Техническая поддержка 24/7</li>
                </ul>
              </div>

              {/* Количество и кнопки */}
              <div className="space-y-4">
                {/* Выбор количества */}
                <div className="flex items-center space-x-4">
                  <label
                    htmlFor="quantity"
                    className="text-sm font-medium text-gray-700"
                  >
                    Количество:
                  </label>
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                      className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500"
                      aria-label="Уменьшить количество"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M20 12H4"
                        />
                      </svg>
                    </button>
                    <input
                      id="quantity"
                      type="number"
                      min="1"
                      max="10"
                      value={quantity}
                      onChange={(e) =>
                        setQuantity(
                          Math.max(
                            1,
                            Math.min(10, parseInt(e.target.value) || 1)
                          )
                        )
                      }
                      className="w-16 h-10 text-center border-0 focus:ring-0 focus:outline-none"
                      aria-label="Количество товара"
                    />
                    <button
                      onClick={() => setQuantity(Math.min(10, quantity + 1))}
                      disabled={quantity >= 10}
                      className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500"
                      aria-label="Увеличить количество"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 4v16m8-8H4"
                        />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Кнопки действий */}
                <div className="flex space-x-4">
                  <button
                    onClick={handleAddToCart}
                    disabled={!product.inStock}
                    className={`flex-1 py-3 px-6 rounded-lg font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                      product.inStock
                        ? "bg-blue-600 text-white hover:bg-blue-700"
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    {product.inStock ? "Добавить в корзину" : "Нет в наличии"}
                  </button>
                  <button
                    onClick={handleBuyNow}
                    disabled={!product.inStock}
                    className={`flex-1 py-3 px-6 rounded-lg font-medium focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 ${
                      product.inStock
                        ? "bg-green-600 text-white hover:bg-green-700"
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    Купить сейчас
                  </button>
                </div>
              </div>

              {/* Дополнительная информация */}
              <div className="border-t border-gray-200 pt-4 space-y-2 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Доставка:</span>
                  <span className="font-medium">1-3 дня</span>
                </div>
                <div className="flex justify-between">
                  <span>Возврат:</span>
                  <span className="font-medium">30 дней</span>
                </div>
                <div className="flex justify-between">
                  <span>Гарантия:</span>
                  <span className="font-medium">2 года</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Детальная информация с табами */}
        <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200">
          {/* Табы */}
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px" aria-label="Табы информации о товаре">
              {[
                { id: "description", name: "Описание" },
                { id: "specifications", name: "Характеристики" },
                { id: "reviews", name: "Отзывы" },
                { id: "shipping", name: "Доставка" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-6 text-sm font-medium border-b-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    activeTab === tab.id
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                  aria-current={activeTab === tab.id ? "page" : undefined}
                >
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>

          {/* Контент табов */}
          <div className="p-6">
            {activeTab === "description" && (
              <div className="prose max-w-none">
                <h3>Подробное описание товара</h3>
                <p>
                  {product.name} - это инновационный продукт, созданный с учетом
                  последних технологических достижений. Мы уделили особое
                  внимание деталям, чтобы обеспечить максимальное удобство
                  использования и долговечность.
                </p>
                <p>
                  Продукт прошел rigorous testing и соответствует всем
                  международным стандартам качества. Каждый элемент тщательно
                  проработан для обеспечения оптимальной производительности.
                </p>
                <ul>
                  <li>Премиальное качество материалов</li>
                  <li>Эргономичный дизайн</li>
                  <li>Простота в использовании</li>
                  <li>Экологически чистые компоненты</li>
                </ul>
              </div>
            )}

            {activeTab === "specifications" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-900">
                    Основные характеристики
                  </h4>
                  <dl className="space-y-2">
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <dt className="text-gray-600">Категория</dt>
                      <dd className="font-medium">{product.category}</dd>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <dt className="text-gray-600">Бренд</dt>
                      <dd className="font-medium">Premium Brand</dd>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <dt className="text-gray-600">Вес</dt>
                      <dd className="font-medium">1.2 кг</dd>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <dt className="text-gray-600">Размеры</dt>
                      <dd className="font-medium">25 × 15 × 5 см</dd>
                    </div>
                  </dl>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-900">Дополнительно</h4>
                  <dl className="space-y-2">
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <dt className="text-gray-600">Гарантия</dt>
                      <dd className="font-medium">2 года</dd>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <dt className="text-gray-600">Страна производства</dt>
                      <dd className="font-medium">Германия</dd>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <dt className="text-gray-600">Материал</dt>
                      <dd className="font-medium">
                        Высококачественный пластик
                      </dd>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <dt className="text-gray-600">Цвет</dt>
                      <dd className="font-medium">Классический черный</dd>
                    </div>
                  </dl>
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-gray-900">
                      {product.rating}
                    </div>
                    <div className="flex text-yellow-400 justify-center mt-1">
                      {"★".repeat(Math.floor(product.rating))}
                      {"☆".repeat(5 - Math.floor(product.rating))}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">
                      на основе 24 отзывов
                    </div>
                  </div>
                  <div className="flex-1 space-y-1">
                    {[5, 4, 3, 2, 1].map((stars) => (
                      <div key={stars} className="flex items-center space-x-2">
                        <span className="text-sm text-gray-600 w-4">
                          {stars}
                        </span>
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-yellow-400 h-2 rounded-full"
                            style={{ width: `${Math.random() * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Пример отзыва */}
                <div className="border-t border-gray-200 pt-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium">АИ</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="font-medium">Алексей Иванов</span>
                        <div className="flex text-yellow-400">
                          {"★".repeat(5)}
                        </div>
                      </div>
                      <p className="text-gray-700 mb-2">
                        Отличный товар! Качество на высоте, доставка быстрая.
                        Рекомендую к покупке.
                      </p>
                      <span className="text-sm text-gray-500">2 дня назад</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "shipping" && (
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-900">
                  Условия доставки
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg
                          className="w-4 h-4 text-green-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      <div>
                        <div className="font-medium">Бесплатная доставка</div>
                        <div className="text-sm text-gray-600">
                          При заказе от 5000 ₽
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg
                          className="w-4 h-4 text-green-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      <div>
                        <div className="font-medium">Курьерская доставка</div>
                        <div className="text-sm text-gray-600">
                          1-3 рабочих дня
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg
                          className="w-4 h-4 text-green-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      <div>
                        <div className="font-medium">Самовывоз</div>
                        <div className="text-sm text-gray-600">
                          Из пунктов выдачи
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg
                          className="w-4 h-4 text-green-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      <div>
                        <div className="font-medium">Оплата при получении</div>
                        <div className="text-sm text-gray-600">
                          Наличными или картой
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Похожие товары */}
        {relatedProducts.length > 0 && (
          <section className="mt-12" aria-labelledby="related-products-heading">
            <h2
              id="related-products-heading"
              className="text-2xl font-bold text-gray-900 mb-6"
            >
              Похожие товары
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <div
                  key={relatedProduct.id}
                  className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="aspect-w-1 aspect-h-1 bg-gray-200">
                    <img
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {relatedProduct.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-gray-900">
                        {relatedProduct.price.toLocaleString("ru-RU")} ₽
                      </span>
                      <button
                        onClick={() =>
                          navigate(`/product/${relatedProduct.id}`)
                        }
                        className="text-blue-600 hover:text-blue-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                      >
                        Подробнее
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default ProductPage;
