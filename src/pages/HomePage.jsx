import React, { useState } from "react";
import Header from "../components/Header";
import Navigation from "../components/Navigation";
import CategoryList from "../components/CategoryList";
import ProductCard from "../components/ProductCard";
import {
  categories,
  products,
  userProfile as initialUserProfile,
  mockLogin,
  mockRegister,
} from "../data/mockData";

const HomePage = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [userProfile, setUserProfile] = useState(initialUserProfile);
  const [isLoading, setIsLoading] = useState(false);

  const filteredProducts = selectedCategory
    ? products.filter((product) => product.category === selectedCategory.name)
    : products;

  const handleAddToCart = (product) => {
    if (product.inStock) {
      setCartItems((prev) => [...prev, product]);
      // Здесь можно добавить уведомление или другую логику
    }
  };

  const handleProfileClick = () => {
    console.log("Profile clicked");
    // Логика открытия профиля для авторизованного пользователя
  };

  const handleCartClick = () => {
    console.log("Cart clicked");
    // Логика открытия корзины
  };

  const handleLogin = async (loginData) => {
    setIsLoading(true);
    try {
      const result = await mockLogin(loginData.email, loginData.password);
      if (result.success) {
        setUserProfile({
          ...userProfile,
          name: result.user.name,
          avatar: result.user.avatar,
          isLoggedIn: true,
        });
        console.log("Login successful:", result.user);
      }
    } catch (error) {
      console.error("Login failed:", error.message);
      // Здесь можно показать уведомление об ошибке
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (registerData) => {
    setIsLoading(true);
    try {
      const result = await mockRegister(registerData);
      if (result.success) {
        setUserProfile({
          ...userProfile,
          name: result.user.name,
          avatar: result.user.avatar,
          isLoggedIn: true,
        });
        console.log("Registration successful:", result.user);
      }
    } catch (error) {
      console.error("Registration failed:", error.message);
      // Здесь можно показать уведомление об ошибке
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Шапка */}
      <Header
        userProfile={userProfile}
        cartItemsCount={cartItems.length}
        onProfileClick={handleProfileClick}
        onCartClick={handleCartClick}
        onLogin={handleLogin}
        onRegister={handleRegister}
      />

      {/* Индикатор загрузки */}
      {isLoading && (
        <div className="fixed top-0 left-0 w-full h-1 bg-blue-600 z-50">
          <div className="h-full bg-blue-400 animate-pulse"></div>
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
        {/* Категории */}
        <CategoryList
          categories={categories}
          onCategorySelect={setSelectedCategory}
        />

        {/* Заголовок секции товаров */}
        <div className="mt-8 mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {selectedCategory ? selectedCategory.name : "Все товары"}
          </h2>
          {selectedCategory && (
            <button
              onClick={() => setSelectedCategory(null)}
              className="mt-2 text-blue-600 hover:text-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
            >
              ← Показать все товары
            </button>
          )}
        </div>

        {/* Сетка товаров */}
        <section
          aria-label={`Список товаров: ${filteredProducts.length} товаров`}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </section>

        {/* Сообщение если нет товаров */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Товары не найдены</p>
          </div>
        )}
      </main>

      {/* Подвал */}
      <footer
        className="bg-white border-t border-gray-200 mt-12"
        role="contentinfo"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-gray-600">
            © 2024 Магазин. Все права защищены.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
