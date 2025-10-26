import React, { useState, useEffect } from "react";

const AccessibilityWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [fontSize, setFontSize] = useState(() => {
    // Восстанавливаем из localStorage
    const saved = localStorage.getItem("accessibility-fontSize");
    return saved ? parseInt(saved) : 100;
  });
  const [highContrast, setHighContrast] = useState(() => {
    const saved = localStorage.getItem("accessibility-highContrast");
    return saved === "true";
  });
  const [grayscale, setGrayscale] = useState(() => {
    const saved = localStorage.getItem("accessibility-grayscale");
    return saved === "true";
  });

  // Сохраняем настройки в localStorage
  useEffect(() => {
    localStorage.setItem("accessibility-fontSize", fontSize.toString());
    localStorage.setItem("accessibility-highContrast", highContrast.toString());
    localStorage.setItem("accessibility-grayscale", grayscale.toString());
  }, [fontSize, highContrast, grayscale]);

  // Применяем настройки доступности к документу
  useEffect(() => {
    // Размер шрифта
    document.documentElement.style.fontSize = `${fontSize}%`;

    // Высокая контрастность - добавляем класс к body
    if (highContrast) {
      document.body.classList.add("high-contrast-mode");
    } else {
      document.body.classList.remove("high-contrast-mode");
    }

    // Оттенки серого - добавляем класс к body
    if (grayscale) {
      document.body.classList.add("grayscale-mode");
    } else {
      document.body.classList.remove("grayscale-mode");
    }
  }, [fontSize, highContrast, grayscale]);

  // Сбрасываем настройки
  const resetSettings = () => {
    setFontSize(100);
    setHighContrast(false);
    setGrayscale(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 accessibility-widget">
      {/* Основная кнопка виджета */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 flex items-center justify-center transition-all"
        aria-label="Настройки доступности"
        aria-expanded={isOpen}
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
            d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4"
          />
        </svg>
      </button>

      {/* Панель настроек */}
      {isOpen && (
        <div
          className="absolute bottom-16 right-0 w-80 bg-white rounded-lg shadow-xl border border-gray-200 p-4"
          role="dialog"
          aria-label="Настройки доступности"
        >
          {/* Заголовок */}
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Настройки доступности
            </h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
              aria-label="Закрыть настройки"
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Размер шрифта */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Размер шрифта: <span className="font-bold">{fontSize}%</span>
            </label>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setFontSize(Math.max(50, fontSize - 10))}
                disabled={fontSize <= 50}
                className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label="Уменьшить шрифт"
              >
                <span className="text-sm font-bold">A-</span>
              </button>

              <div className="flex-1">
                <input
                  type="range"
                  min="50"
                  max="200"
                  step="10"
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  aria-valuemin={50}
                  aria-valuemax={200}
                  aria-valuenow={fontSize}
                />
              </div>

              <button
                onClick={() => setFontSize(Math.min(200, fontSize + 10))}
                disabled={fontSize >= 200}
                className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label="Увеличить шрифт"
              >
                <span className="text-sm font-bold">A+</span>
              </button>
            </div>
          </div>

          {/* Высокая контрастность */}
          <div className="mb-4">
            <label className="flex items-center space-x-3 cursor-pointer group">
              <div className="relative">
                <input
                  type="checkbox"
                  checked={highContrast}
                  onChange={(e) => setHighContrast(e.target.checked)}
                  className="sr-only"
                  aria-describedby="high-contrast-description"
                />
                <div
                  className={`w-10 h-6 rounded-full transition-colors ${
                    highContrast ? "bg-blue-600" : "bg-gray-300"
                  }`}
                ></div>
                <div
                  className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                    highContrast ? "transform translate-x-4" : ""
                  }`}
                ></div>
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                Высокая контрастность
              </span>
            </label>
            <p
              id="high-contrast-description"
              className="text-xs text-gray-500 mt-1 ml-12"
            >
              Увеличивает контрастность текста и фона для лучшей читаемости
            </p>
          </div>

          {/* Оттенки серого */}
          <div className="mb-6">
            <label className="flex items-center space-x-3 cursor-pointer group">
              <div className="relative">
                <input
                  type="checkbox"
                  checked={grayscale}
                  onChange={(e) => setGrayscale(e.target.checked)}
                  className="sr-only"
                  aria-describedby="grayscale-description"
                />
                <div
                  className={`w-10 h-6 rounded-full transition-colors ${
                    grayscale ? "bg-blue-600" : "bg-gray-300"
                  }`}
                ></div>
                <div
                  className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                    grayscale ? "transform translate-x-4" : ""
                  }`}
                ></div>
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                Оттенки серого
              </span>
            </label>
            <p
              id="grayscale-description"
              className="text-xs text-gray-500 mt-1 ml-12"
            >
              Убирает цвета для людей с дальтонизмом
            </p>
          </div>

          {/* Кнопка сброса */}
          <div className="flex justify-between items-center pt-4 border-t border-gray-200">
            <button
              onClick={resetSettings}
              className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
              aria-label="Сбросить настройки доступности"
            >
              Сбросить настройки
            </button>

            <button
              onClick={() => setIsOpen(false)}
              className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Применить
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccessibilityWidget;
