import React, { useState, useEffect } from "react";
import SearchBar from "./SearchBar";
import AuthModal from "./AuthModal";
import CartModal from "./CartModal";
import { apiService } from "../services/api";

const Header = ({ onProfileClick }) => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isCartModalOpen, setIsCartModalOpen] = useState(false);
  const [userProfile, setUserProfile] = useState({
    isLoggedIn: false,
    name: "",
    avatar: "",
    isStaff: false,
  });
  const [cartItemsCount, setCartItemsCount] = useState(0);

  // Проверяем авторизацию при загрузке компонента
  useEffect(() => {
    checkAuthStatus();

    // Слушаем событие для открытия модалки авторизации
    const handleOpenAuthModal = () => setIsAuthModalOpen(true);
    window.addEventListener("openAuthModal", handleOpenAuthModal);

    return () => {
      window.removeEventListener("openAuthModal", handleOpenAuthModal);
    };
  }, []);

  useEffect(() => {
    if (userProfile.isLoggedIn) {
      loadCartCount();
    } else {
      setCartItemsCount(0);
    }
  }, [userProfile.isLoggedIn]);

  const checkAuthStatus = () => {
    const token = localStorage.getItem("authToken");
    const userData = localStorage.getItem("user");

    if (token && userData) {
      try {
        const user = JSON.parse(userData);
        setUserProfile({
          isLoggedIn: true,
          name:
            user.first_name && user.last_name
              ? `${user.first_name} ${user.last_name}`
              : user.username,
          avatar: "http://localhost:8000/media/profiles/default-avatar.png",
          isStaff: user.is_staff || false,
        });
      } catch (error) {
        console.error("Error parsing user data:", error);
        logout();
      }
    }
  };

  const loadCartCount = async () => {
    try {
      const cart = await apiService.getCart();
      setCartItemsCount(cart.items_count || cart.items?.length || 0);
    } catch (err) {
      console.error("Error loading cart count:", err);
      setCartItemsCount(0);
    }
  };

  const handleLogin = (userData) => {
    setUserProfile({
      isLoggedIn: true,
      name:
        userData.first_name && userData.last_name
          ? `${userData.first_name} ${userData.last_name}`
          : userData.username,
      avatar: "http://localhost:8000/media/profiles/default-avatar.png",
      isStaff: userData.is_staff || false,
    });
    setIsAuthModalOpen(false);
    loadCartCount();
  };

  const handleRegister = (userData) => {
    console.log("User registered:", userData);
  };

  const logout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    setUserProfile({
      isLoggedIn: false,
      name: "",
      avatar: "",
      isStaff: false,
    });
    setCartItemsCount(0);
  };

  const handleProfileClick = () => {
    if (userProfile.isLoggedIn) {
      onProfileClick();
    } else {
      setIsAuthModalOpen(true);
    }
  };

  const handleCartClick = () => {
    if (userProfile.isLoggedIn) {
      setIsCartModalOpen(true);
    } else {
      setIsAuthModalOpen(true);
    }
  };

  const handleLogout = () => {
    logout();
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
              {userProfile.isLoggedIn ? (
                <div className="flex items-center space-x-3">
                  <div className="relative group">
                    <button
                      onClick={handleProfileClick}
                      className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      aria-label="Профиль пользователя"
                    >
                      <img
                        src={userProfile.avatar}
                        alt="Аватар пользователя"
                        className="w-8 h-8 rounded-full"
                      />
                      <span className="hidden sm:block text-gray-700 font-medium">
                        {userProfile.name}
                      </span>
                    </button>

                    {/* Выпадающее меню */}
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                      <button
                        onClick={handleProfileClick}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Мой профиль
                      </button>
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                      >
                        Выйти
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <button
                  onClick={handleProfileClick}
                  className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  aria-label="Войти в аккаунт"
                >
                  <img
                    src={
                      "http://localhost:8000/media/profiles/default-avatar.png"
                    }
                    alt="Войти в аккаунт"
                    className="w-8 h-8 rounded-full"
                  />
                  <span className="hidden sm:block text-gray-700 font-medium">
                    Войти
                  </span>
                </button>
              )}

              {/* Корзина */}
              <button
                onClick={handleCartClick}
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

      {/* Модальное окно корзины */}
      <CartModal
        isOpen={isCartModalOpen}
        onClose={() => setIsCartModalOpen(false)}
      />
    </>
  );
};

export default Header;
