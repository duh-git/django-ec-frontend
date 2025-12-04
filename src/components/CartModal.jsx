import React, { useState, useEffect } from "react";
import { apiService } from "../services/api";

const CartModal = ({ isOpen, onClose }) => {
  const [cart, setCart] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isOpen) {
      loadCart();
    }
  }, [isOpen]);

  const loadCart = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Проверяем авторизацию перед запросом
      const token = localStorage.getItem("authToken");
      if (!token) {
        setError("Для просмотра корзины необходимо войти в систему");
        return;
      }

      const cartData = await apiService.getCart();
      setCart(cartData);
    } catch (err) {
      console.error("Error loading cart:", err);

      // Проверяем, если ошибка авторизации
      if (err.message.includes("403") || err.message.includes("401")) {
        setError("Ошибка авторизации. Пожалуйста, войдите снова.");
        // Очищаем невалидный токен
        localStorage.removeItem("authToken");
        localStorage.removeItem("user");
      } else {
        setError("Ошибка загрузки корзины");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const updateQuantity = async (cartItemId, newQuantity) => {
    if (newQuantity < 1) return;

    try {
      setError(null);
      await apiService.updateCartItem(cartItemId, newQuantity);
      await loadCart(); // Перезагружаем корзину
    } catch (err) {
      console.error("Error updating quantity:", err);
      setError("Ошибка обновления количества");
    }
  };

  const removeItem = async (cartItemId) => {
    try {
      setError(null);
      await apiService.removeFromCart(cartItemId);
      await loadCart(); // Перезагружаем корзину
    } catch (err) {
      console.error("Error removing item:", err);
      setError("Ошибка удаления товара");
    }
  };

  const handleCheckout = () => {
    // Здесь будет переход к оформлению заказа
    console.log("Proceed to checkout");
  };

  const handleRetry = () => {
    loadCart();
  };

  const handleLoginRedirect = () => {
    onClose();
    // Здесь можно открыть модалку авторизации
    window.dispatchEvent(new CustomEvent("openAuthModal"));
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {/* Заголовок */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Корзина</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Содержимое */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {isLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Загрузка корзины...</p>
            </div>
          ) : error ? (
            <div className="text-center py-8">
              <p className="text-red-600 mb-4">{error}</p>
              <div className="space-x-2">
                {error.includes("авторизации") || error.includes("войти") ? (
                  <button
                    onClick={handleLoginRedirect}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                  >
                    Войти
                  </button>
                ) : (
                  <button
                    onClick={handleRetry}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                  >
                    Повторить
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
                >
                  Закрыть
                </button>
              </div>
            </div>
          ) : !cart || !cart.items || cart.items.length === 0 ? (
            <div className="text-center py-12">
              <svg
                className="w-24 h-24 text-gray-300 mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5.5M7 13l2.5 5.5m0 0L17 21"
                />
              </svg>
              <p className="text-gray-500 text-lg mb-4">Корзина пуста</p>
              <button
                onClick={onClose}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
              >
                Продолжить покупки
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg"
                >
                  <img
                    src={
                      item.product_image ||
                      "http://localhost:8000/media/products/default.jpg"
                    }
                    alt={item.product_name}
                    className="w-16 h-16 object-cover rounded"
                  />

                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">
                      {item.product_name}
                    </h3>
                    <p className="text-lg font-bold text-blue-600">
                      {item.product_price} ₽
                    </p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      -
                    </button>
                    <span className="w-12 text-center font-medium">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded"
                    >
                      +
                    </button>
                  </div>

                  <div className="text-right">
                    <p className="text-lg font-bold">{item.total_price} ₽</p>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      Удалить
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Футер с общей суммой */}
        {cart && cart.items && cart.items.length > 0 && (
          <div className="border-t border-gray-200 p-6 bg-gray-50">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-medium">Итого:</span>
              <span className="text-2xl font-bold text-blue-600">
                {cart.total_price} ₽
              </span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              Оформить заказ
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartModal;
