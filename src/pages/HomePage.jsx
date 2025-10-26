import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Navigation from "../components/Navigation";
import CategoryList from "../components/CategoryList";
import ProductCard from "../components/ProductCard";
import { apiService } from "../services/api";
import { userProfile as initialUserProfile } from "../data/mockData";

const HomePage = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [userProfile, setUserProfile] = useState(initialUserProfile);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Загрузка данных при монтировании
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [categoriesData, productsData] = await Promise.all([
        apiService.getMainCategories(),
        apiService.getProducts({ is_featured: true }),
      ]);
      setCategories(categoriesData);
      setProducts(productsData);
    } catch (err) {
      setError("Ошибка загрузки данных");
      console.error("Error loading data:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCategorySelect = async (category) => {
    setSelectedCategory(category);
    setIsLoading(true);
    try {
      const productsData = await apiService.getProducts({
        category: category.id,
      });
      setProducts(productsData);
    } catch (err) {
      setError("Ошибка загрузки товаров");
      console.error("Error loading products:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleShowAllProducts = async () => {
    setSelectedCategory(null);
    setIsLoading(true);
    try {
      const productsData = await apiService.getProducts();
      setProducts(productsData);
    } catch (err) {
      setError("Ошибка загрузки товаров");
      console.error("Error loading products:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToCart = (product) => {
    if (product.is_available) {
      setCartItems((prev) => [...prev, product]);
      // Здесь можно добавить уведомление
    }
  };

  const handleCreateProduct = () => {
    // Переход на страницу создания продукта
    window.location.href = "/product/create";
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={loadData}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Повторить попытку
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        userProfile={userProfile}
        cartItemsCount={cartItems.length}
        onProfileClick={() => {}}
        onCartClick={() => {}}
      />

      {/* Кнопка создания продукта (для админов) */}
      {userProfile.isLoggedIn && userProfile.isStaff && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <button
            onClick={handleCreateProduct}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            + Добавить продукт
          </button>
        </div>
      )}

      {/* Основная навигация */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3">
            <Navigation />
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Индикатор загрузки */}
        {isLoading && (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Загрузка...</p>
          </div>
        )}

        {/* Категории */}
        {!isLoading && (
          <CategoryList
            categories={categories}
            onCategorySelect={handleCategorySelect}
          />
        )}

        {/* Заголовок секции товаров */}
        {!isLoading && (
          <div className="mt-8 mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              {selectedCategory
                ? selectedCategory.name
                : "Рекомендуемые товары"}
            </h2>
            {selectedCategory && (
              <button
                onClick={handleShowAllProducts}
                className="mt-2 text-blue-600 hover:text-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
              >
                ← Показать все товары
              </button>
            )}
          </div>
        )}

        {/* Сетка товаров */}
        {!isLoading && products.length > 0 && (
          <section
            aria-label={`Список товаров: ${products.length} товаров`}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </section>
        )}

        {/* Сообщение если нет товаров */}
        {!isLoading && products.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Товары не найдены</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default HomePage;
