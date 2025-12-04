import React, { useState } from "react";

const AuthModal = ({ isOpen, onClose, onLogin, onRegister }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    password2: "",
    first_name: "",
    last_name: "",
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const validateForm = () => {
    const newErrors = {};

    // Username validation
    if (!formData.username) {
      newErrors.username = "Имя пользователя обязательно";
    } else if (formData.username.length < 3) {
      newErrors.username = "Имя пользователя должно быть не менее 3 символов";
    }

    // Email validation (только для регистрации)
    if (!isLogin) {
      if (!formData.email) {
        newErrors.email = "Email обязателен";
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = "Некорректный формат email";
      }
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = "Пароль обязателен";
    }
    // } else if (formData.password.length < 6) {
    //   newErrors.password = "Пароль должен быть не менее 6 символов";
    // }

    // Confirm password validation for registration
    if (!isLogin) {
      if (!formData.password2) {
        newErrors.password2 = "Подтверждение пароля обязательно";
      } else if (formData.password !== formData.password2) {
        newErrors.password2 = "Пароли не совпадают";
      }

      // Name validation for registration
      if (!formData.first_name) {
        newErrors.first_name = "Имя обязательно";
      }
      if (!formData.last_name) {
        newErrors.last_name = "Фамилия обязательна";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form submitted"); // Добавим для отладки

    if (!validateForm()) {
      console.log("Form validation failed", errors);
      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      if (isLogin) {
        // Логин
        console.log("Attempting login with:", {
          username: formData.username,
          password: formData.password,
        });

        const response = await fetch("http://localhost:8000/api/auth/login/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: formData.username,
            password: formData.password,
          }),
        });

        console.log("Login response status:", response.status);
        const data = await response.json();
        console.log("Login response data:", data);

        if (response.ok) {
          // Сохраняем токен в localStorage
          localStorage.setItem("authToken", data.token);
          localStorage.setItem("user", JSON.stringify(data.user));

          onLogin(data.user);
          resetForm();
          onClose();
        } else {
          setErrors({ submit: data.detail || data.error || "Ошибка входа" });
        }
      } else {
        // Регистрация
        console.log("Attempting registration with:", formData);

        const response = await fetch(
          "http://localhost:8000/api/auth/register/",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              username: formData.username,
              email: formData.email,
              password: formData.password,
              password2: formData.password2,
              first_name: formData.first_name,
              last_name: formData.last_name,
            }),
          }
        );

        console.log("Register response status:", response.status);
        const data = await response.json();
        console.log("Register response data:", data);

        if (response.ok) {
          onRegister(data.user);
          resetForm();
          // После успешной регистрации показываем сообщение и переключаем на логин
          setErrors({ submit: "Регистрация успешна! Теперь вы можете войти." });
          setTimeout(() => {
            setIsLogin(true);
            setErrors({});
          }, 2000);
        } else {
          // Обработка ошибок валидации от сервера
          const serverErrors = {};
          Object.keys(data).forEach((key) => {
            serverErrors[key] = Array.isArray(data[key])
              ? data[key][0]
              : data[key];
          });
          setErrors(serverErrors);
        }
      }
    } catch (error) {
      console.error("Auth error:", error);
      setErrors({ submit: "Ошибка сети. Попробуйте позже." });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const resetForm = () => {
    setFormData({
      username: "",
      email: "",
      password: "",
      password2: "",
      first_name: "",
      last_name: "",
    });
    setErrors({});
  };

  const switchMode = () => {
    setIsLogin(!isLogin);
    resetForm();
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
        {/* Заголовок */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2
            id="auth-modal-title"
            className="text-2xl font-bold text-gray-900"
          >
            {isLogin ? "Вход в аккаунт" : "Регистрация"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
            aria-label="Закрыть окно"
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

        {/* Форма */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Имя пользователя */}
          <div>
            <label
              htmlFor="username"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Имя пользователя *
            </label>
            <input
              id="username"
              name="username"
              type="text"
              value={formData.username}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.username ? "border-red-500" : "border-gray-300"
              }`}
              aria-describedby={errors.username ? "username-error" : undefined}
            />
            {errors.username && (
              <p id="username-error" className="mt-1 text-sm text-red-600">
                {errors.username}
              </p>
            )}
          </div>

          {/* Email (только для регистрации) */}
          {!isLogin && (
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Email *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.email ? "border-red-500" : "border-gray-300"
                }`}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && (
                <p id="email-error" className="mt-1 text-sm text-red-600">
                  {errors.email}
                </p>
              )}
            </div>
          )}

          {/* Имя и Фамилия (только для регистрации) */}
          {!isLogin && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="first_name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Имя *
                </label>
                <input
                  id="first_name"
                  name="first_name"
                  type="text"
                  value={formData.first_name}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.first_name ? "border-red-500" : "border-gray-300"
                  }`}
                  aria-describedby={
                    errors.first_name ? "first_name-error" : undefined
                  }
                />
                {errors.first_name && (
                  <p
                    id="first_name-error"
                    className="mt-1 text-sm text-red-600"
                  >
                    {errors.first_name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="last_name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Фамилия *
                </label>
                <input
                  id="last_name"
                  name="last_name"
                  type="text"
                  value={formData.last_name}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.last_name ? "border-red-500" : "border-gray-300"
                  }`}
                  aria-describedby={
                    errors.last_name ? "last_name-error" : undefined
                  }
                />
                {errors.last_name && (
                  <p id="last_name-error" className="mt-1 text-sm text-red-600">
                    {errors.last_name}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Пароль */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Пароль *
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.password ? "border-red-500" : "border-gray-300"
              }`}
              aria-describedby={errors.password ? "password-error" : undefined}
            />
            {errors.password && (
              <p id="password-error" className="mt-1 text-sm text-red-600">
                {errors.password}
              </p>
            )}
          </div>

          {/* Подтверждение пароля (только для регистрации) */}
          {!isLogin && (
            <div>
              <label
                htmlFor="password2"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Подтверждение пароля *
              </label>
              <input
                id="password2"
                name="password2"
                type="password"
                value={formData.password2}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.password2 ? "border-red-500" : "border-gray-300"
                }`}
                aria-describedby={
                  errors.password2 ? "password2-error" : undefined
                }
              />
              {errors.password2 && (
                <p id="password2-error" className="mt-1 text-sm text-red-600">
                  {errors.password2}
                </p>
              )}
            </div>
          )}

          {/* Общие ошибки */}
          {errors.submit && (
            <div
              className={`p-3 border rounded-lg ${
                errors.submit.includes("успешна")
                  ? "bg-green-50 border-green-200 text-green-600"
                  : "bg-red-50 border-red-200 text-red-600"
              }`}
            >
              <p className="text-sm">{errors.submit}</p>
            </div>
          )}

          {/* Кнопка отправки */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                {isLogin ? "Вход..." : "Регистрация..."}
              </div>
            ) : isLogin ? (
              "Войти"
            ) : (
              "Зарегистрироваться"
            )}
          </button>

          {/* Переключение между входом и регистрацией */}
          <div className="text-center pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              {isLogin ? "Еще нет аккаунта?" : "Уже есть аккаунт?"}{" "}
              <button
                type="button"
                onClick={switchMode}
                className="text-blue-600 hover:text-blue-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
              >
                {isLogin ? "Зарегистрироваться" : "Войти"}
              </button>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AuthModal;
