import React, { useState } from "react";
import SearchBar from "./SearchBar";
import AuthModal from "./AuthModal";

const Header = ({
  userProfile,
  cartItemsCount,
  onProfileClick,
  onCartClick,
  onLogin,
  onRegister,
}) => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const handleProfileClick = () => {
    if (userProfile.isLoggedIn) {
      onProfileClick();
    } else {
      setIsAuthModalOpen(true);
    }
  };

  const handleLogin = (loginData) => {
    console.log("Login attempt:", loginData);
    // Здесь будет вызов API для входа
    onLogin(loginData);
    setIsAuthModalOpen(false);
  };

  const handleRegister = (registerData) => {
    console.log("Register attempt:", registerData);
    // Здесь будет вызов API для регистрации
    onRegister(registerData);
    setIsAuthModalOpen(false);
  };

  return (
    <>
      <header
        className="bg-white shadow-sm border-b border-gray-200"
        role="banner"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Логотип */}
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-gray-900">
                <a
                  href="/"
                  className="hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                >
                  Магазин
                </a>
              </h1>
            </div>

            {/* Поиск */}
            <div className="flex-1 max-w-2xl mx-8">
              <SearchBar />
            </div>

            {/* Профиль и корзина */}
            <div className="flex items-center space-x-4">
              {/* Профиль */}
              <button
                onClick={handleProfileClick}
                className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label={
                  userProfile.isLoggedIn
                    ? "Профиль пользователя"
                    : "Войти в аккаунт"
                }
              >
                <img
                  src={userProfile.avatar}
                  alt={
                    userProfile.isLoggedIn
                      ? "Аватар пользователя"
                      : "Войти в аккаунт"
                  }
                  className="w-8 h-8 rounded-full"
                />
                <span className="hidden sm:block text-gray-700 font-medium">
                  {userProfile.isLoggedIn ? userProfile.name : "Войти"}
                </span>
              </button>

              {/* Корзина */}
              <button
                onClick={onCartClick}
                className="relative p-2 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label={`Корзина, ${cartItemsCount} товаров`}
              >
                <svg
                  className="w-6 h-6 text-gray-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5.5M7 13l2.5 5.5m0 0L17 21"
                  />
                </svg>
                {cartItemsCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartItemsCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Модальное окно авторизации */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLogin={handleLogin}
        onRegister={handleRegister}
      />
    </>
  );
};

export default Header;
